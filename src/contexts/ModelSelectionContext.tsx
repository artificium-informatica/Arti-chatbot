import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ModelSelectionContext, type ModelSelectionContextType } from './model-selection-context';
import { ModelService } from '../services/modelService';
import { storageService } from '../services/storageService';

interface ModelSelectionProviderProps {
  children: ReactNode;
}

const ModelSelectionProvider: React.FC<ModelSelectionProviderProps> = ({ children }) => {
  const [selectedModel, setSelectedModelState] = useState<string>(ModelService.getDefaultModel());
  const [availableModels] = useState(ModelService.getAvailableModels());
  const [modelError, setModelError] = useState<string | null>(null);

  // Load saved model on mount
  useEffect(() => {
    const savedModel = storageService.loadSelectedModel();
    if (savedModel && availableModels.some(model => model.id === savedModel)) {
      setSelectedModelState(savedModel);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setSelectedModel = (modelId: string) => {
    setSelectedModelState(modelId);
    storageService.saveSelectedModel(modelId);
    // Clear any previous model errors when switching models
    setModelError(null);
  };

  const clearModelError = () => {
    setModelError(null);
  };

  const contextValue: ModelSelectionContextType = {
    selectedModel,
    availableModels,
    setSelectedModel,
    modelError,
    clearModelError,
  };

  return (
    <ModelSelectionContext.Provider value={contextValue}>
      {children}
    </ModelSelectionContext.Provider>
  );
};

export default ModelSelectionProvider;