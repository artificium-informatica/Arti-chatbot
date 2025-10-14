import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <img src="/AI_logo_blue.svg" alt="AI Logo" className="logo-image" />
        </div>
        <div className="header-text">
          <h1 className="header-title">Artificium Informatica - we build AI solutions for your company</h1>
          <p className="header-subtitle">Chat with Arti, our intelligent assistant, to learn more about our company and services</p>
        </div>
      </div>
    </header>
  );
};

export default Header;