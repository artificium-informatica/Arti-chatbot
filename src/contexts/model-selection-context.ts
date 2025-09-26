import { createContext } from 'react';
import type { LLMOption } from '../types/model';

export interface ModelSelectionContextType {
  selectedModel: string;
  availableModels: LLMOption[];
  setSelectedModel: (modelId: string) => void;
  modelError: string | null;
  clearModelError: () => void;
}

export const ModelSelectionContext = createContext<ModelSelectionContextType | undefined>(undefined);