/**
 * OpenAI Provider
 * 
 * Implements InferenceProvider interface for OpenAI API
 */

import OpenAI from 'openai';
import type { 
  InferenceProvider, 
  ChatCompletionParams, 
  ChatCompletionResponse 
} from './InferenceProvider';
import { logger } from '../utils/logger';

export class OpenAIProvider implements InferenceProvider {
  readonly providerId = 'openai';
  private client: OpenAI;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('OpenAI API key is required');
    }
    this.client = new OpenAI({ apiKey });
  }

  async chatCompletion(params: ChatCompletionParams): Promise<ChatCompletionResponse> {
    try {
      logger.log(`OpenAI: Calling chatCompletion for model ${params.model}`);
      
      const response = await this.client.chat.completions.create({
        model: params.model,
        messages: params.messages.map(msg => ({
          role: msg.role,
          content: msg.content,
        })),
        max_tokens: params.maxTokens,
        temperature: params.temperature,
      });

      const content = response.choices[0]?.message?.content || '';
      
      logger.log(`OpenAI: Response received, content length: ${content.length}`);

      return {
        content,
        finishReason: response.choices[0]?.finish_reason || undefined,
        usage: response.usage ? {
          promptTokens: response.usage.prompt_tokens || 0,
          completionTokens: response.usage.completion_tokens || 0,
          totalTokens: response.usage.total_tokens || 0,
        } : undefined,
      };
    } catch (error) {
      logger.error('OpenAI API error:', error);
      throw this.normalizeError(error);
    }
  }

  supportsModel(modelId: string): boolean {
    // List of supported OpenAI models
    const supportedModels = [
      'gpt-4o-mini',
      'gpt-5-mini',
      'gpt-4.1-mini',

    ];
    return supportedModels.some(model => modelId.startsWith(model));
  }

  getRequiredEnvVars(): string[] {
    return ['OPENAI_API_KEY'];
  }

  isConfigured(): boolean {
    return !!process.env.OPENAI_API_KEY;
  }

  private normalizeError(error: unknown): Error {
    if (error instanceof Error) {
      const message = error.message.toLowerCase();
      
      // Check for common OpenAI error patterns
      if (message.includes('401') || message.includes('unauthorized') || message.includes('api key')) {
        return new Error('OpenAI authentication failed. Please verify your API key.');
      }
      if (message.includes('429') || message.includes('rate limit') || message.includes('quota')) {
        return new Error('OpenAI rate limit exceeded. Please try again later.');
      }
      if (message.includes('model') && (message.includes('not found') || message.includes('does not exist'))) {
        return new Error(`OpenAI model not found or not available. Please verify the model identifier.`);
      }
      if (message.includes('timeout') || message.includes('timed out')) {
        return new Error('OpenAI request timeout. Please try again.');
      }
      if (message.includes('insufficient_quota') || message.includes('billing')) {
        return new Error('OpenAI account quota exceeded. Please check your billing status.');
      }
      if (message.includes('invalid_request') || message.includes('invalid request')) {
        return new Error('Invalid request to OpenAI. Please check your input.');
      }
      
      // Return original error if no specific pattern matched
      return error;
    }
    
    // For non-Error objects
    return new Error(`OpenAI API call failed: ${String(error)}`);
  }
}
