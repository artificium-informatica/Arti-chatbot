import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import HamburgerButton from './HamburgerButton';
import NavigationMenu from './NavigationMenu';
import DesktopNavigation from './DesktopNavigation';
import './Header.css';

// Feature flag - can be controlled via environment variable
const ENABLE_NAVIGATION_MENU = import.meta.env.VITE_ENABLE_NAVIGATION_MENU === 'true' || true;

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu = () => setMenuOpen(false);

  // Navigate to chat (return to home page)
  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="header">
      {/* Skip to main content link for keyboard users */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      
      <div className={`header-content ${ENABLE_NAVIGATION_MENU ? 'with-nav' : ''}`}>
        {ENABLE_NAVIGATION_MENU && (
          <div className="hamburger-button-container">
            <HamburgerButton 
              ref={hamburgerRef}
              isOpen={menuOpen} 
              onClick={toggleMenu} 
            />
          </div>
        )}
        
        <div className="header-logo-text-wrapper">
          <div 
            className="header-logo clickable-logo" 
            onClick={handleLogoClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoClick();
              }
            }}
            aria-label="Return to chat"
            title="Return to chat"
          >
            <img src="/AI_logo_blue.svg" alt="AI Logo" className="logo-image" />
          </div>
          <div 
            className="header-text clickable-title" 
            onClick={handleLogoClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoClick();
              }
            }}
            aria-label="Go to home page"
            title="Go to home page"
          >
            <h1 className="header-title">Artificium Informatica</h1>
          </div>
        </div>

        {/* Desktop Navigation - visible on desktop (≥768px) */}
        {ENABLE_NAVIGATION_MENU && (
          <div className="desktop-navigation-container">
            <DesktopNavigation />
          </div>
        )}
      </div>
      
      {ENABLE_NAVIGATION_MENU && (
        <NavigationMenu 
          isOpen={menuOpen} 
          onClose={closeMenu} 
          triggerRef={hamburgerRef}
        />
      )}
    </header>
  );
};

export default Header;