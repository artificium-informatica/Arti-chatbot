import type { Handler, HandlerEvent, HandlerResponse } from '@netlify/functions';
import { 
  InferenceClient,
  InferenceClientError,
  InferenceClientProviderApiError 
} from '@huggingface/inference';
import { SimpleRAG } from './utils/ragUtils';
import { APIThrottler, isValidChatResponse } from './utils/apiThrottler';
import { logger } from './utils/logger';
import * as fs from 'fs';
import * as path from 'path';

const throttler = APIThrottler.getInstance();

const MAX_TOKENS: number = process.env.OUTPUT_TOKENS_LIMIT ? parseInt(process.env.OUTPUT_TOKENS_LIMIT, 10) : 1000
const chatbotName: string = process.env.CHATBOT_NAME ? process.env.CHATBOT_NAME : 'Arti';
const domainExpertise: string = process.env.CHATBOT_DOMAIN_EXPERTISE ? process.env.CHATBOT_DOMAIN_EXPERTISE : 'general knowledge';
const maxUserInteractions: number = process.env.MAX_USER_MESSAGES ? parseInt(process.env.MAX_USER_MESSAGES, 10) : 1000;
const ragEnabled: boolean = process.env.ENABLE_RAG === "true"
const customSystemPrompt: boolean = process.env.CUSTOM_SYSTEM_PROMPT === "true"

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatRequest {
  messages: ChatMessage[];
  model?: string;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
};

const handler: Handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  // Handle CORS preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: corsHeaders,
      body: '',
    };
  }

  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    // Get environment variables
    const apiKey = process.env.HUGGINGFACE_API_KEY;
    const defaultModel = process.env.DEFAULT_HUGGINGFACE_MODEL || '';

    if (!apiKey) {
      return {
        statusCode: 500,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'HuggingFace API key not configured' }),
      };
    }

    // Initialize HuggingFace Inference Client
    const client = new InferenceClient(apiKey);

    // Parse request body
    const requestBody: ChatRequest = JSON.parse(event.body || '{}');
    const { messages, model = defaultModel } = requestBody;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Messages array is required' }),
      };
    }

    // Create a working copy to avoid mutating the original messages array
    let processedMessages = [...messages];

    if (customSystemPrompt) {
      const hasSystemMessage = processedMessages.some(msg => msg.role === 'system');
      // Add system prompt message at the beginning if not already present      
      if (!hasSystemMessage) {
        try {
          // load a system prompt from a file
          let systemPrompt = ''
          const promptFile = path.resolve('netlify/functions/data/custom_system_prompt.md')
          if (fs.existsSync(promptFile)) {
            systemPrompt = fs.readFileSync(promptFile, 'utf8');
            // Substitute ${domainExpertise} placeholder with actual value from env variable
            systemPrompt = systemPrompt.replace(/{{domainExpertise}}/g, domainExpertise);
            systemPrompt = systemPrompt.replace(/{{chatbotName}}/g, chatbotName);
            logger.log(`Prompt loaded from file: ${promptFile}`);
            logger.log(`Chatbot name set to: ${chatbotName}`);            
            logger.log(`Domain expertise substituted: ${domainExpertise}`);

            processedMessages = [
              {
                role: 'system',
                content: systemPrompt
              },
              ...processedMessages
            ];

          } else {
            throw new Error(`Prompt file not found in expected location ${promptFile}`);
          }
        } catch(error) {
            logger.error(error);    
        }     
      }
    } else {
      logger.log('Custom system prompt feature disabled, proceeding with default system prompt.');
    }

    // User input enhancement: Get the latest user message and enhance it with domain context
    if (domainExpertise.toLowerCase() !== 'general knowledge') {

      const match = domainExpertise.match(/\*\*(.*?)\*\*/);
      const domainExpertiseShort = match ? match[1] : domainExpertise;

      // Find and enhance the most recent user message (immutably)
      let userMessageEnhanced = false;
      processedMessages = processedMessages.map((msg, index) => {
        // Only enhance the last user message
        if (!userMessageEnhanced && msg.role === 'user' && index === processedMessages.findLastIndex(m => m.role === 'user')) {
          userMessageEnhanced = true;
          return {
            ...msg,
            content: `${domainExpertiseShort}: ${msg.content}`
          };
        }
        return msg;
      });
      logger.log(`Enhanced latest user message with domain expertise: ${domainExpertiseShort}`);
    }

    let enhancedMessages = [...processedMessages];

    // Initialize RAG and enhance the conversation with context if available
    if (ragEnabled) {
      try {
        logger.log('Initializing RAG client...');
        const ragClient = new SimpleRAG(apiKey);
        
        // Check if vector store exists and search for relevant context
        logger.log('Checking if vector store exists...');
        const vectorStoreExists = await ragClient.vectorStoreExists();
        logger.log('Vector store exists:', vectorStoreExists);

        // Get the enhanced latest user message for RAG search
        const latestUserMessage = processedMessages
          .slice()
          .reverse()
          .find(msg => msg.role === 'user')?.content || '';
        
        if (vectorStoreExists) {
          const relevantDocs = await ragClient.searchSimilar(latestUserMessage);
          
          if (relevantDocs.length > 0) {
            const context = relevantDocs
              .map(doc => doc.content)
              .join('\n\n---\n\n');
            
            // Add context as an assistant message to guide the response
            const contextMessage = {
              role: 'assistant' as const,
              content: `Answer the question ONLY using below CONTEXT with relevant information.\n\n CONTEXT: ${context}`
            };
            
            enhancedMessages = [...processedMessages, contextMessage];
            logger.log(`Enhanced conversation with ${relevantDocs.length} relevant documents`);
            logger.log(`Full context ${contextMessage.content}`);
          } else {
            logger.log(`No relevant documents found for context.`);          
          }
        }
      } catch (error) {
        console.warn('RAG enhancement failed, proceeding with original messages:', error);
      }
    } else {
      logger.log('RAG is disabled, proceeding without it.');
    }

    // Call HuggingFace Chat Completion API with throttling
    const result = await throttler.throttledChatCompletion(client, {
      model: model,
      messages: enhancedMessages.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      max_tokens: MAX_TOKENS,
    });


   // Check if conversation has reached maximum messages limit
    if (messages.length >= (maxUserInteractions-1)*2) {
      logger.log(`Conversation ended: reached maximum of ${maxUserInteractions} interactions with a user`);
    }


    // Extract response from chat completion
    if (isValidChatResponse(result)) {
      const generatedText = result.choices[0].message.content || '';
      
      if (!generatedText.trim()) {
        throw new Error('Empty response from AI model');
      }
      
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({
          message: {
            role: 'assistant',
            content: generatedText.trim(),
            timestamp: new Date().toISOString(),
            conversationEnded: (messages.length >= (maxUserInteractions-1)*2) ? true : false
          },
        }),
      };
    }

    // If no valid response was generated
    throw new Error('No valid response received from AI model');

  } catch (error) {
    console.error('Function error:', error);
    
    // Handle HuggingFace specific errors
    if (error instanceof InferenceClientProviderApiError) {
      console.error('Provider API Error:', error.message);
      return {
        statusCode: 503,
        headers: corsHeaders,
        body: JSON.stringify({ 
          error: 'AI service error',
          details: 'The AI service is temporarily unavailable. Please try again later.'
        }),
      };
    }
    
    if (error instanceof InferenceClientError) {
      console.error('Inference Client Error:', error.message);
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ 
          error: 'Request error',
          details: 'Invalid request. Please check your input and try again.'
        }),
      };
    }
    
    // Handle general errors
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ 
        error: 'Internal server error',
        details: 'An unexpected error occurred. Please try again later.'
      }),
    };
  }
};

export { handler };