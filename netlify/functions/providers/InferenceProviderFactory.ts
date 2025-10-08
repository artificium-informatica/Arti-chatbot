/**
 * InferenceProviderFactory
 * 
 * Factory for creating inference provider instances
 * Supports provider inference from model identifier or explicit provider:model format
 */

import type { InferenceProvider } from './InferenceProvider';
import { HuggingFaceProvider } from './HuggingFaceProvider';
import { OpenAIProvider } from './OpenAIProvider';
import { logger } from '../utils/logger';

export interface ProviderValidationResult {
  provider: string;
  configured: boolean;
  missingVars: string[];
}

export interface ProviderResult {
  provider: InferenceProvider;
  modelId: string;
}

type ProviderConstructor = new (apiKey: string) => InferenceProvider;

export class InferenceProviderFactory {
  private static providerRegistry = new Map<string, ProviderConstructor>([
    ['huggingface', HuggingFaceProvider],
    ['openai', OpenAIProvider],
    // Anthropic will be added in Phase 3
  ]);

  /**
   * Create a provider instance based on model identifier
   * Model format options:
   * 1. "provider:model" - explicit provider (e.g., "openai:gpt-4o-mini")
   * 2. "model" - infer provider from model name (e.g., "gpt-4o-mini" -> OpenAI)
   * 
   * Returns both the provider instance and the parsed model ID
   */
  static createProvider(modelIdentifier: string): ProviderResult {
    const [providerOrModel, maybeModel] = modelIdentifier.split(':');
    
    let providerId: string;
    let modelId: string;

    if (maybeModel) {
      // Explicit format: "provider:model"
      providerId = providerOrModel.toLowerCase();
      modelId = maybeModel;
    } else {
      // Infer provider from model name
      providerId = this.inferProvider(providerOrModel);
      modelId = providerOrModel;
    }

    logger.log(`Creating provider: ${providerId} for model: ${modelId}`);

    const providerConstructor = this.providerRegistry.get(providerId);
    if (!providerConstructor) {
      throw new Error(`Unknown provider: ${providerId}. Available providers: ${Array.from(this.providerRegistry.keys()).join(', ')}`);
    }

    const apiKey = this.getApiKey(providerId);
    if (!apiKey) {
      throw new Error(`API key not configured for provider: ${providerId}. Please set ${this.getEnvVarName(providerId)}`);
    }

    const provider = new providerConstructor(apiKey);

    if (!provider.supportsModel(modelId)) {
      logger.warn(`Model ${modelId} may not be supported by ${providerId}`);
    }

    return { provider, modelId };
  }

  /**
   * Infer provider from model identifier
   */
  private static inferProvider(modelId: string): string {
    // OpenAI models (Phase 2)
    if (modelId.startsWith('gpt-')) {
      return 'openai';
    }

    // Anthropic models (Phase 3)
    if (modelId.startsWith('claude-')) {
      return 'anthropic';
    }

    // Default to HuggingFace for all other models
    return 'huggingface';
  }

  /**
   * Get API key for provider from environment
   */
  private static getApiKey(providerId: string): string | undefined {
    const keyMap: Record<string, string> = {
      huggingface: process.env.HUGGINGFACE_API_KEY || '',
      openai: process.env.OPENAI_API_KEY || '',
      anthropic: process.env.ANTHROPIC_API_KEY || '',
    };

    return keyMap[providerId] || undefined;
  }

  /**
   * Get environment variable name for provider
   */
  private static getEnvVarName(providerId: string): string {
    const envVarMap: Record<string, string> = {
      huggingface: 'HUGGINGFACE_API_KEY',
      openai: 'OPENAI_API_KEY',
      anthropic: 'ANTHROPIC_API_KEY',
    };

    return envVarMap[providerId] || `${providerId.toUpperCase()}_API_KEY`;
  }

  /**
   * List all configured providers
   */
  static getAvailableProviders(): string[] {
    const providers: string[] = [];
    
    for (const [providerId] of this.providerRegistry) {
      const apiKey = this.getApiKey(providerId);
      if (apiKey) {
        providers.push(providerId);
      }
    }

    return providers;
  }

  /**
   * Validate all provider configurations
   */
  static validateConfiguration(): ProviderValidationResult[] {
    const results: ProviderValidationResult[] = [];

    for (const [providerId, ProviderClass] of this.providerRegistry) {
      const apiKey = this.getApiKey(providerId);
      
      try {
        // Create a temporary instance to get required vars
        const tempProvider = new ProviderClass(apiKey || 'VALIDATION_PLACEHOLDER');
        const requiredVars = tempProvider.getRequiredEnvVars();
        const missingVars = requiredVars.filter(v => !process.env[v]);

        results.push({
          provider: providerId,
          configured: missingVars.length === 0,
          missingVars,
        });
      } catch {
        // If we can't even create a dummy instance, mark as not configured
        results.push({
          provider: providerId,
          configured: false,
          missingVars: [this.getEnvVarName(providerId)],
        });
      }
    }

    return results;
  }
}
