import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <img src="/AI_logo_blue.svg" alt="AI Logo" className="logo-image" />
        </div>
        <h1 className="header-title">Arti – Artificium Virtual Assistant</h1>
      </div>
    </header>
  );
};

export default Header;