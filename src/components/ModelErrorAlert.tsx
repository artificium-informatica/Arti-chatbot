import React from 'react';

interface ModelErrorAlertProps {
  error: string;
  onClose: () => void;
}

const ModelErrorAlert: React.FC<ModelErrorAlertProps> = ({
  error,
  onClose
}) => (
  <div className="model-error-alert">
    <p><strong>Model Error:</strong> {error}</p>
    <div className="error-actions">
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);

export default ModelErrorAlert;