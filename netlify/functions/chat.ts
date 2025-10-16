import type { Handler, HandlerEvent, HandlerResponse } from '@netlify/functions';
import { InferenceProviderFactory } from './providers/InferenceProviderFactory';
import type { ChatRequest } from './types';
import { SimpleRAG } from './utils/ragUtils';
import { APIThrottler } from './utils/apiThrottler';
import { logger } from './utils/logger';
import * as fs from 'fs';
import * as path from 'path';

const defaultModelName = 'Qwen/Qwen3-30B-A3B-Instruct-2507'
const throttler = APIThrottler.getInstance();

// Validate provider configuration at startup
const providerValidation = InferenceProviderFactory.validateConfiguration();
providerValidation.forEach(result => {
  if (result.configured) {
    logger.log(`✓ Provider '${result.provider}' is configured`);
  } else {
    logger.warn(`✗ Provider '${result.provider}' is NOT configured. Missing: ${result.missingVars.join(', ')}`);
  }
});

const configuredProviders = providerValidation.filter(p => p.configured).map(p => p.provider);
if (configuredProviders.length === 0) {
  logger.error('CRITICAL: No inference providers are configured! Please set at least one API key.');
} else {
  logger.log(`Available providers: ${configuredProviders.join(', ')}`);
}

const MAX_TOKENS: number = process.env.OUTPUT_TOKENS_LIMIT ? parseInt(process.env.OUTPUT_TOKENS_LIMIT, 10) : 1000
const chatbotName: string = process.env.CHATBOT_NAME ? process.env.CHATBOT_NAME : 'Arti';
const domainExpertise: string = process.env.CHATBOT_DOMAIN_EXPERTISE ? process.env.CHATBOT_DOMAIN_EXPERTISE : 'general knowledge';
const maxUserInteractions: number = process.env.MAX_USER_MESSAGES ? parseInt(process.env.MAX_USER_MESSAGES, 10) : 1000;
const ragEnabled: boolean = process.env.ENABLE_RAG === "true"
const customSystemPrompt: boolean = process.env.CUSTOM_SYSTEM_PROMPT === "true"
const chatLanguage: string = (process.env.VITE_CHAT_LANGUAGE?.toLowerCase() === 'pl') ? 'pl' : 'en';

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
    // Get default model from environment
    const defaultModel = process.env.VITE_DEFAULT_HUGGINGFACE_MODEL || process.env.DEFAULT_MODEL || defaultModelName;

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

    // Create provider for the selected model
    let provider;
    let modelId;
    try {
      const result = InferenceProviderFactory.createProvider(model);
      provider = result.provider;
      modelId = result.modelId;
      logger.log(`Using provider: ${provider.providerId} for model: ${modelId}`);
    } catch (error) {
      logger.error('Provider creation failed:', error);
      
      // Provide detailed error information to user
      const errorDetails = error instanceof Error 
        ? `${error.message}. Please check your model identifier and ensure the provider API key is configured.`
        : 'Unknown error occurred during provider initialization.';
      
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ 
          error: 'Provider Configuration Error',
          details: errorDetails,
          model: model,
          suggestion: 'Verify that the model identifier is correct and the corresponding API key (HUGGINGFACE_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY) is set.'
        }),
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
          // Try language-specific file first
          const promptFile = path.resolve(`netlify/functions/data/custom_system_prompt_${chatLanguage}.md`)
          
          if (fs.existsSync(promptFile)) {
            systemPrompt = fs.readFileSync(promptFile, 'utf8');
            logger.log(`Prompt loaded from language-specific file (${chatLanguage}): ${promptFile}`);
          } else {
            // Fallback to English if language-specific file not found
            logger.warn(`System prompt file not found for language '${chatLanguage}', trying fallback to 'en'`);
            const fallbackFile = path.resolve('netlify/functions/data/custom_system_prompt_en.md');
            
            if (fs.existsSync(fallbackFile)) {
              systemPrompt = fs.readFileSync(fallbackFile, 'utf8');
              logger.log(`Prompt loaded from fallback English file: ${fallbackFile}`);
            } else {
              throw new Error(`No system prompt files found. Expected: ${promptFile} or ${fallbackFile}`);
            }
          }
          
          // Substitute placeholders with actual values from env variables
          systemPrompt = systemPrompt.replace(/{{domainExpertise}}/g, domainExpertise);
          systemPrompt = systemPrompt.replace(/{{chatbotName}}/g, chatbotName);
          logger.log(`Chatbot name set to: ${chatbotName}`);            
          logger.log(`Domain expertise substituted: ${domainExpertise}`);

          processedMessages = [
            {
              role: 'system',
              content: systemPrompt
            },
            ...processedMessages
          ];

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
        // RAG needs HuggingFace API key
        const hfApiKey = process.env.HUGGINGFACE_API_KEY;
        if (!hfApiKey) {
          logger.warn('RAG enabled but HUGGINGFACE_API_KEY not set, skipping RAG enhancement');
        } else {
          const ragClient = new SimpleRAG(hfApiKey);
        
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
        }
      } catch (error) {
        console.warn('RAG enhancement failed, proceeding with original messages:', error);
      }
    } else {
      logger.log('RAG is disabled, proceeding without it.');
    }

    // Call inference provider with throttling
    const result = await throttler.throttledChatCompletion(provider, {
      model: modelId,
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
    const generatedText = result.content || '';
    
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

  } catch (error) {
    console.error('Function error:', error);
    
    // Handle standard Error objects
    if (error instanceof Error) {
      console.error('Error:', error.message);
      
      // Determine status code based on error message patterns
      let statusCode = 500;
      let errorType = 'Internal server error';
      
      // Client errors (400)
      if (error.message.includes('Invalid') || 
          error.message.includes('required') ||
          error.message.includes('verify') ||
          error.message.toLowerCase().includes('authentication')) {
        statusCode = 400;
        errorType = 'Request error';
      }
      
      // Service unavailable errors (503)
      if (error.message.includes('rate limit') ||
          error.message.includes('timeout') ||
          error.message.includes('unavailable')) {
        statusCode = 503;
        errorType = 'Service unavailable';
      }
      
      return {
        statusCode: statusCode,
        headers: corsHeaders,
        body: JSON.stringify({ 
          error: errorType,
          details: error.message
        }),
      };
    }
    
    // Handle general unknown errors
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