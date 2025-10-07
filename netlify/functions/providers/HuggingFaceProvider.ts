/**
 * HuggingFace Inference Provider
 * 
 * Implements InferenceProvider interface for HuggingFace Inference API
 */

import { InferenceClient } from '@huggingface/inference';
import type { 
  InferenceProvider, 
  ChatCompletionParams, 
  ChatCompletionResponse 
} from './InferenceProvider';
import { logger } from '../utils/logger';

// Type guard for HuggingFace response validation
function isValidHuggingFaceResponse(result: unknown): result is { 
  choices: Array<{ 
    message: { content: string };
    finish_reason?: string;
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
} {
  if (typeof result !== 'object' || result === null) {
    return false;
  }
  
  const response = result as Record<string, unknown>;
  
  if (!('choices' in response) || !Array.isArray(response.choices)) {
    return false;
  }
  
  const choices = response.choices as unknown[];
  if (choices.length === 0) {
    return false;
  }
  
  const firstChoice = choices[0] as Record<string, unknown>;
  if (!('message' in firstChoice)) {
    return false;
  }
  
  const message = firstChoice.message as Record<string, unknown>;
  return typeof message?.content === 'string';
}

export class HuggingFaceProvider implements InferenceProvider {
  readonly providerId = 'huggingface';
  private client: InferenceClient;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('HuggingFace API key is required');
    }
    this.client = new InferenceClient(apiKey);
  }

  async chatCompletion(params: ChatCompletionParams): Promise<ChatCompletionResponse> {
    try {
      logger.log(`HuggingFace: Calling chatCompletion for model ${params.model}`);
      
      const result = await this.client.chatCompletion({
        model: params.model,
        messages: params.messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        max_tokens: params.maxTokens,
        temperature: params.temperature,
      });

      // Validate response structure
      if (!isValidHuggingFaceResponse(result)) {
        logger.error('Invalid response format from HuggingFace API');
        throw new Error('Invalid response format from HuggingFace API');
      }

      const content = result.choices[0].message.content;
      
      logger.log(`HuggingFace: Response received, content length: ${content.length}`);

      return {
        content,
        finishReason: result.choices[0].finish_reason,
        usage: result.usage ? {
          promptTokens: result.usage.prompt_tokens || 0,
          completionTokens: result.usage.completion_tokens || 0,
          totalTokens: result.usage.total_tokens || 0,
        } : undefined,
      };
    } catch (error) {
      logger.error('HuggingFace API error:', error);
      throw this.normalizeError(error);
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  supportsModel(modelId: string): boolean {
    // HuggingFace supports a wide range of models
    // For now, we assume any model ID could be valid
    // Could be enhanced with a whitelist or API validation
    return true;
  }

  getRequiredEnvVars(): string[] {
    return ['HUGGINGFACE_API_KEY'];
  }

  isConfigured(): boolean {
    return !!process.env.HUGGINGFACE_API_KEY;
  }

  private normalizeError(error: unknown): Error {
    if (error instanceof Error) {
      // Check for common HuggingFace error patterns
      if (error.message.includes('401') || error.message.includes('authentication')) {
        return new Error('HuggingFace authentication failed. Please verify your API key.');
      }
      if (error.message.includes('429') || error.message.includes('rate limit')) {
        return new Error('HuggingFace rate limit exceeded. Please try again later.');
      }
      if (error.message.includes('model') || error.message.includes('not found')) {
        return new Error(`HuggingFace model not found or not available. Please verify the model identifier.`);
      }
      if (error.message.includes('timeout')) {
        return new Error('HuggingFace request timeout. Please try again.');
      }
      // Return original error if no specific pattern matched
      return error;
    }
    
    // For non-Error objects
    return new Error(`HuggingFace API call failed: ${String(error)}`);
  }
}
