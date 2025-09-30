import React, { useEffect, useRef } from 'react';
import Message from './Message';
import WelcomeMessage from './WelcomeMessage';
import EndMessage from './EndMessage';
import { useChat } from '../contexts/useChat';
import './ChatArea.css';

const ChatArea: React.FC = () => {
  const { messages, isLoading, error, hasConversationEnded } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="chat-area">
      <div className="chat-messages">
        <WelcomeMessage />        
        {messages.length === 0 ? ( '' ) : (
          messages.map((message) => (
            <Message key={message.id} message={message} />
          ))
        )}
        
        {hasConversationEnded && <EndMessage />}
        
        {isLoading && (
          <div className="loading-indicator-container">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        
        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatArea;