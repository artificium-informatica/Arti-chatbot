/**
 * InferenceProvider Interface
 * 
 * Common interface for all AI inference providers (HuggingFace, OpenAI, Anthropic, etc.)
 */

import type { ChatMessage } from '../types';

export interface ChatCompletionParams {
  model: string;
  messages: ChatMessage[];
  maxTokens?: number;
  temperature?: number;
  [key: string]: unknown; // Allow provider-specific options
}

export interface ChatCompletionResponse {
  content: string;
  finishReason?: 'stop' | 'length' | 'content_filter' | string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface InferenceProvider {
  /**
   * Unique identifier for the provider (e.g., 'huggingface', 'openai', 'anthropic')
   */
  readonly providerId: string;

  /**
   * Send a chat completion request to the provider
   */
  chatCompletion(params: ChatCompletionParams): Promise<ChatCompletionResponse>;

  /**
   * Validate if a model is supported by this provider
   */
  supportsModel(modelId: string): boolean;

  /**
   * Get provider-specific configuration requirements
   */
  getRequiredEnvVars(): string[];

  /**
   * Validate provider configuration
   */
  isConfigured(): boolean;
}
