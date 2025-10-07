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
          <h1 className="header-title">Artificium Informatica company page</h1>
          <p className="header-subtitle">Hosted by Arti, our Intelligent Assistant</p>
        </div>
      </div>
    </header>
  );
};

export default Header;