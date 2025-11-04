import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { PredefinedMessageService } from '../services/predefinedMessageService';
import { getChatTranslations } from '../services/languageService';
import './EndMessage.css';

const chatbotName = import.meta.env.VITE_CHATBOT_NAME || 'Arti';
const chatbotIcon = import.meta.env.VITE_CHATBOT_ICON || '';

/**
 * EndMessage component displays a static end message when the conversation limit is reached.
 * This message is purely for UI purposes and is never sent to the LLM.
 */
const EndMessage: React.FC = () => {
  const t = getChatTranslations();
  const [endContent, setEndContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMessage = async () => {
      try {
        const content = await PredefinedMessageService.loadEndMessage();
        setEndContent(content);
      } catch (error) {
        console.error('Failed to load end message:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMessage();
  }, []);

  if (isLoading) {
    return (
      <div className="end-message loading">
        <div className="end-content">
          <p>{t.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="end-message">
      <div className="end-avatar">
        {chatbotIcon ? (
          <img 
            src={chatbotIcon} 
            alt={chatbotName}
            className="end-avatar-image"
          />
        ) : (
          chatbotName
        )}
      </div>
      <div className="end-content">
        <div className="end-bubble">
          <ReactMarkdown>{endContent}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default EndMessage;
