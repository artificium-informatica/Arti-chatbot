import React from 'react';
import { useModelSelection } from '../hooks/useModelSelection';
import './ModelSelector.css';

interface ModelSelectorProps {
  disabled?: boolean;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({
  disabled = false
}) => {
  const { selectedModel, availableModels, setSelectedModel } = useModelSelection();

  return (
    <div className="model-selector">
      <select 
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value)}
        disabled={disabled}
        className="model-dropdown"
        title="Select AI Model"
      >
        {availableModels.map(model => (
          <option key={model.id} value={model.id} disabled={!model.isAvailable}>
            {model.displayName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ModelSelector;