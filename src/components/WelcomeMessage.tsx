import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { PredefinedMessageService } from '../services/predefinedMessageService';
import { getChatTranslations } from '../services/languageService';
import './WelcomeMessage.css';

const chatbotName = import.meta.env.VITE_CHATBOT_NAME || 'Arti';
const chatbotIcon = import.meta.env.VITE_CHATBOT_ICON || '';

/**
 * WelcomeMessage component displays a static welcome message at the start of a conversation.
 * This message is purely for UI purposes and is never sent to the LLM.
 */
const WelcomeMessage: React.FC = () => {
  const t = getChatTranslations();
  const [welcomeContent, setWelcomeContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMessage = async () => {
      try {
        const content = await PredefinedMessageService.loadWelcomeMessage();
        setWelcomeContent(content);
      } catch (error) {
        console.error('Failed to load welcome message:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMessage();
  }, []);

  if (isLoading) {
    return (
      <div className="welcome-message loading">
        <div className="welcome-content">
          <p>{t.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="welcome-message">
      <div className="welcome-avatar">
        {chatbotIcon ? (
          <img 
            src={chatbotIcon} 
            alt={chatbotName}
            className="welcome-avatar-image"
          />
        ) : (
          chatbotName
        )}
      </div>
      <div className="welcome-content">
        <div className="welcome-bubble">
          <ReactMarkdown>{welcomeContent}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;
