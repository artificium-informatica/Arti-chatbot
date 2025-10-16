import React from 'react';
import { Link } from 'react-router-dom';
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
  // Get chat route and chatbot name from environment variables
  const chatRoute = href || import.meta.env.VITE_CHAT_ROUTE || '/';
  const chatbotName = import.meta.env.VITE_CHATBOT_NAME || 'Arti';
  const buttonLabel = label || `Chat with ${chatbotName}`;

  return (
    <Link 
      to={chatRoute} 
      className={`cta-button ${className}`}
      aria-label={`Start chat with ${chatbotName}`}
    >
      {buttonLabel}
    </Link>
  );
};

export default CTAButton;
