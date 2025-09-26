import React, { useState } from 'react';
import { IoSend } from 'react-icons/io5';
import { useChat } from '../contexts/useChat';
import { useModelSelection } from '../hooks/useModelSelection';
import ModelSelector from './ModelSelector';
import ModelErrorAlert from './ModelErrorAlert';
import './MessageInput.css';

const MessageInput: React.FC = () => {
  const [message, setMessage] = useState('');
  const { sendMessage, isLoading } = useChat();
  const { modelError, clearModelError } = useModelSelection();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      const messageToSend = message.trim();
      setMessage('');
      await sendMessage(messageToSend);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="message-input-container">
      {modelError && (
        <ModelErrorAlert 
          error={modelError} 
          onClose={clearModelError} 
        />
      )}
      <form onSubmit={handleSubmit} className="message-input-form">
        <div className="input-wrapper">
          <ModelSelector />
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={isLoading ? "AI is thinking..." : "Message AI Chatbot..."}
            className="message-input"
            maxLength={1000}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!message.trim() || isLoading}
            className="send-button"
            aria-label="Send message"
          >
            <IoSend />
          </button>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;