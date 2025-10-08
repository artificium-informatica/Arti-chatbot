import type { LLMOption } from '../types/model';



export class ModelService {
  private static parseAvailableModels(): LLMOption[] {
    // Check for new multi-provider format first
    const newModelsEnv = import.meta.env.VITE_AVAILABLE_MODELS;
    if (newModelsEnv) {
      return newModelsEnv.split(',').map((modelSpec: string) => {
        const trimmed = modelSpec.trim();
        const [providerOrModel, maybeModel] = trimmed.split(':');
        
        let provider = 'huggingface';
        let modelId = trimmed;
        let displayName = trimmed;

        if (maybeModel) {
          // Explicit format: "provider:model"
          provider = providerOrModel.toLowerCase();
          modelId = maybeModel;
          displayName = this.formatDisplayName(maybeModel, provider);
        } else {
          // Infer provider
          provider = this.inferProvider(providerOrModel);
          modelId = providerOrModel;
          displayName = this.formatDisplayName(providerOrModel, provider);
        }

        return {
          id: trimmed, // Keep original format for backend
          name: modelId,
          displayName,
          isAvailable: true,
        };
      });
    }
    
    // Fallback to legacy HuggingFace-only format
    const legacyModelsEnv = import.meta.env.VITE_HUGGINGFACE_AVAILABLE_MODELS;
    if (legacyModelsEnv) {
      return legacyModelsEnv.split(',').map((model: string) => ({
        id: model.trim(),
        name: model.trim(),
        displayName: this.formatDisplayName(model.trim(), 'huggingface'),
        isAvailable: true
      }));
    }
    
    // Hardcoded fallback list with multi-provider support
    return [
      { 
        id: 'openai:gpt-4o-mini', 
        name: 'gpt-4o-mini',
        displayName: 'OpenAI GPT-4 Omni Mini', 
        isAvailable: true 
      },
      { 
        id: 'openai:gpt-4.1-mini', 
        name: 'gpt-4.1-mini',
        displayName: 'OpenAI GPT-4.1 Mini', 
        isAvailable: true 
      },
      { 
        id: 'huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507', 
        name: 'Qwen/Qwen3-30B-A3B-Instruct-2507',
        displayName: 'HuggingFace Qwen 3 30B (Default)', 
        isAvailable: true 
      },
      { 
        id: 'huggingface:meta-llama/Llama-3.1-8B-Instruct', 
        name: 'meta-llama/Llama-3.1-8B-Instruct',
        displayName: 'HuggingFace Llama 3.1 8B', 
        isAvailable: true 
      },
    ];
  }

  private static inferProvider(modelId: string): string {
    if (modelId.startsWith('gpt-')) {
      return 'openai';
    }
    if (modelId.startsWith('claude-')) {
      return 'anthropic';
    }
    return 'huggingface';
  }

  private static formatProviderName(provider: string): string {
    const names: Record<string, string> = {
      huggingface: 'HuggingFace',
      openai: 'OpenAI',
      anthropic: 'Anthropic',
    };
    return names[provider] || provider;
  }
  
  private static formatDisplayName(modelId: string, provider: string): string {
    // Provider-aware display names
    const displayNames: Record<string, string> = {
      // OpenAI models
      'gpt-4o-mini': 'GPT-4 Omni Mini',
      'gpt-4.1-mini': 'GPT-4.1 Mini',
      'gpt-5-mini': 'GPT-5 Mini',
      
      // Anthropic models
      'claude-3-5-sonnet-20241022': 'Claude 3.5 Sonnet',
      'claude-3-5-haiku-20241022': 'Claude 3.5 Haiku',
      'claude-3-opus-20240229': 'Claude 3 Opus',
      'claude-3-sonnet-20240229': 'Claude 3 Sonnet',
      
      // HuggingFace models
      'deepseek-ai/DeepSeek-V3-0324': 'DeepSeek V3',
      'meta-llama/Llama-3.1-8B-Instruct': 'Llama 3.1 8B',
      'meta-llama/Llama-3.2-3B-Instruct': 'Llama 3.2 3B',
      'Qwen/Qwen2.5-7B-Instruct': 'Qwen 2.5 7B',
      'Qwen/Qwen3-30B-A3B-Instruct-2507': 'Qwen 3 30B',
      'zai-org/GLM-4.5': 'GLM 4.5',
    };
    
    const baseName = displayNames[modelId] || modelId;
    const providerPrefix = this.formatProviderName(provider);
    
    return `${providerPrefix} ${baseName}`;
  }
  
  static getAvailableModels(): LLMOption[] {
    return this.parseAvailableModels();
  }
  
  static getDefaultModel(): string {
    // Check new multi-provider format first
    const newDefault = import.meta.env.VITE_DEFAULT_MODEL;
    if (newDefault) {
      return newDefault;
    }
    
    // Fallback to legacy HuggingFace-only format
    const legacyDefault = import.meta.env.VITE_DEFAULT_HUGGINGFACE_MODEL;
    if (legacyDefault) {
      return `huggingface:${legacyDefault}`;
    }
    
    // Final fallback
    return 'huggingface:Qwen/Qwen3-30B-A3B-Instruct-2507';
  }
}

