import type { LLMOption } from '../types/model';

export class ModelService {
  private static parseAvailableModels(): LLMOption[] {
    const modelsEnv = import.meta.env.VITE_HUGGINGFACE_AVAILABLE_MODELS;
    
    if (!modelsEnv) {
      // Hardcoded fallback list
      return [
        { 
          id: 'deepseek-ai/DeepSeek-V3-0324', 
          name: 'deepseek-ai/DeepSeek-V3-0324',
          displayName: 'DeepSeek V3 (Recommended)', 
          isAvailable: true 
        },
        { 
          id: 'meta-llama/Llama-3.1-8B-Instruct', 
          name: 'meta-llama/Llama-3.1-8B-Instruct',
          displayName: 'Llama 3.1 8B', 
          isAvailable: true 
        },
        { 
          id: 'meta-llama/Llama-3.2-3B-Instruct', 
          name: 'meta-llama/Llama-3.2-3B-Instruct',
          displayName: 'Llama 3.2 3B (Fast)', 
          isAvailable: true 
        },
        { 
          id: 'Qwen/Qwen2.5-7B-Instruct', 
          name: 'Qwen/Qwen2.5-7B-Instruct',
          displayName: 'Qwen 2.5 7B', 
          isAvailable: true 
        }
      ];
    }
    
    return modelsEnv.split(',').map((model: string) => ({
      id: model.trim(),
      name: model.trim(),
      displayName: this.formatDisplayName(model.trim()),
      isAvailable: true
    }));
  }
  
  private static formatDisplayName(modelId: string): string {
    // Convert model IDs to user-friendly names
    const displayNames: Record<string, string> = {
      'deepseek-ai/DeepSeek-V3-0324': 'DeepSeek V3 (Recommended)',
      'meta-llama/Llama-3.1-8B-Instruct': 'Llama 3.1 8B',
      'meta-llama/Llama-3.2-3B-Instruct': 'Llama 3.2 3B (Fast)',
      'Qwen/Qwen2.5-7B-Instruct': 'Qwen 2.5 7B'
    };
    
    return displayNames[modelId] || modelId;
  }
  
  static getAvailableModels(): LLMOption[] {
    return this.parseAvailableModels();
  }
  
  static getDefaultModel(): string {
    return import.meta.env.VITE_HUGGINGFACE_DEFAULT_MODEL || 'deepseek-ai/DeepSeek-V3-0324';
  }
}

export const modelService = new ModelService();