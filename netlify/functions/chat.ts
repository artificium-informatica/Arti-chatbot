import type { Handler, HandlerEvent, HandlerResponse } from '@netlify/functions';
import { 
  InferenceClient,
  InferenceClientError,
  InferenceClientProviderApiError 
} from '@huggingface/inference';
import { SimpleRAG } from './utils/ragUtils';

const MAX_TOKENS: number = 1000
const MAX_MESSAGES: number = 15

interface ChatMessage {
  role: 'user' | 'assistant';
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
    const defaultModel = process.env.DEFAULT_HUGGINGFACE_MODEL || 'mistralai/Mixtral-8x7B-Instruct-v0.1';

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

    // Limit messages to the most recent MAX_MESSAGES to save input tokens
    const limitedMessages = messages.length > MAX_MESSAGES 
      ? messages.slice(-MAX_MESSAGES) 
      : messages;

    if (messages.length > MAX_MESSAGES) {
      console.log(`Limited messages from ${messages.length} to ${MAX_MESSAGES} to save input tokens`);
    }

    // Prepare chat messages for the API
    const chatMessages = limitedMessages.map(msg => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content
    }));

    // RAG Enhancement: Get the latest user message for context search
    const latestUserMessage = limitedMessages
      .slice()
      .reverse()
      .find(msg => msg.role === 'user')?.content || '';

    // Initialize RAG and enhance the conversation with context if available
    let enhancedMessages = [...chatMessages];
    try {
      console.log('Initializing RAG client...');
      const ragClient = new SimpleRAG(apiKey);
      
      // Check if vector store exists and search for relevant context
      console.log('Checking if vector store exists...');
      const vectorStoreExists = await ragClient.vectorStoreExists();
      console.log('Vector store exists:', vectorStoreExists);
      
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
          
          enhancedMessages = [...chatMessages, contextMessage];
          console.log(`Enhanced conversation with ${relevantDocs.length} relevant documents`);
          console.log(`Full context ${contextMessage.content}`);
        } else {
          console.log(`No relevant documents found for context.`);          
        }
      }
    } catch (error) {
      console.warn('RAG enhancement failed, proceeding with original messages:', error);
    }

    // Call HuggingFace Chat Completion API
    const result = await client.chatCompletion({
      model: model,
      messages: enhancedMessages,
      max_tokens: MAX_TOKENS,
 
    });

    // Extract response from chat completion
    if (result.choices && result.choices.length > 0 && result.choices[0].message) {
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