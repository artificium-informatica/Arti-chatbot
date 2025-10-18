import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './CTAButton.css';

interface CTAButtonProps {
  label?: string;
  href?: string;
  className?: string;
}

const CTAButton: React.FC<CTAButtonProps> = ({ 
  label, 
  href,
  className = '' 
}) => {
  const location = useLocation();
  const { t } = useTranslation('common');
  
  // Extract locale from path
  const getLocalePrefix = () => {
    const match = location.pathname.match(/^\/(en|pl)/);
    return match ? match[0] : '/en';
  };
  
  const localePrefix = getLocalePrefix();
  
  // Get chat route from environment variables
  const chatRoute = href || import.meta.env.VITE_CHAT_ROUTE || '/';
  const chatbotName = import.meta.env.VITE_CHATBOT_NAME || 'Arti';

  const fullChatRoute = `${localePrefix}${chatRoute}`;
  const buttonLabel = label || `${t('buttons.startChat')} ${chatbotName}`;

  return (
    <Link 
      to={fullChatRoute} 
      className={`cta-button ${className}`}
      aria-label={`${t('nav.chat')} ${chatbotName}`}
    >
      {buttonLabel}
    </Link>
  );
};

export default CTAButton;
