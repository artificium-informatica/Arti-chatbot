import React from 'react';
import type { Message as MessageType } from '../types';
import './Message.css';

interface MessageProps {
  message: MessageType;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const hasError = message.status === 'error';
  
  return (
    <div className={`message ${isUser ? 'message-user' : 'message-assistant'} ${hasError ? 'message-error' : ''}`}>
      <div className="message-avatar">
        {isUser ? 'You' : 'AI'}
      </div>
      <div className="message-content">
        <div className="message-bubble">
          {message.content}
        </div>
        <div className="message-timestamp">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          {hasError && <span className="error-indicator"> ⚠️</span>}
        </div>
      </div>
    </div>
  );
};

export default Message;