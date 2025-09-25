import { useContext } from 'react';
import { ModelSelectionContext } from '../contexts/model-selection-context';

export const useModelSelection = () => {
  const context = useContext(ModelSelectionContext);
  if (!context) {
    throw new Error('useModelSelection must be used within ModelSelectionProvider');
  }
  return context;
};