import React, { useState, useRef, useEffect } from 'react';
import { IoSend } from 'react-icons/io5';
import { useChat } from '../contexts/useChat';
import { useModelSelection } from '../hooks/useModelSelection';
import ModelSelector from './ModelSelector';
import ModelErrorAlert from './ModelErrorAlert';
import { getChatTranslations } from '../services/languageService';
import './MessageInput.css';

const showModelSelector = import.meta.env.VITE_SHOW_LLM_SELECTION === 'true';
const chatbotName = import.meta.env.VITE_CHATBOT_NAME || 'Arti';
const maxMessageSize = parseInt(import.meta.env.VITE_MAX_MESSAGE_SIZE || '1000', 10);

const MessageInput: React.FC = () => {
  const t = getChatTranslations();
  const [message, setMessage] = useState('');
  const { sendMessage, isLoading, hasConversationEnded } = useChat();
  const { modelError, clearModelError } = useModelSelection();
  const inputRef = useRef<HTMLInputElement>(null);
  
  const remainingChars = maxMessageSize - message.length;
  const isNearLimit = remainingChars <= 50;
  const isAtLimit = remainingChars <= 0;

  // Focus input after agent response (when loading completes)
  useEffect(() => {
    if (!isLoading && !hasConversationEnded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading, hasConversationEnded]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading && !isAtLimit && !hasConversationEnded) {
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
          {showModelSelector && <ModelSelector />}
          <input
            ref={inputRef}
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={
              hasConversationEnded 
                ? t.conversationEnded 
                : isLoading 
                  ? t.thinkingMessage(chatbotName) 
                  : t.messagePlaceholder(chatbotName)
            }
            className={`message-input ${isNearLimit ? 'near-limit' : ''} ${isAtLimit ? 'at-limit' : ''}`}
            maxLength={maxMessageSize}
            disabled={isLoading || hasConversationEnded}
          />
          <button
            type="submit"
            disabled={!message.trim() || isLoading || isAtLimit || hasConversationEnded}
            className="send-button"
            aria-label={t.sendButtonLabel}
          >
            <IoSend />
          </button>
        </div>
        <div className={`character-counter ${isNearLimit ? 'warning' : ''} ${isAtLimit ? 'error' : ''}`}>
          {remainingChars} {t.charactersRemaining}
        </div>
      </form>
    </div>
  );
};

export default MessageInput;