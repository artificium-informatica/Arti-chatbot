export interface LLMOption {
  id: string;
  name: string;
  displayName: string;
  isAvailable: boolean;
}

export interface ModelSelectionState {
  selectedModel: string;
  availableModels: LLMOption[];
  lastError?: string;
}