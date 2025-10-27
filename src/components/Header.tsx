import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HamburgerButton from './HamburgerButton';
import NavigationMenu from './NavigationMenu';
import DesktopNavigation from './DesktopNavigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import './Header.css';

// Feature flag - can be controlled via environment variable
const ENABLE_NAVIGATION_MENU = import.meta.env.VITE_ENABLE_NAVIGATION_MENU === 'true' || true;

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation('common');

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu = () => setMenuOpen(false);

  // Extract locale from path
  const getLocalePrefix = () => {
    const match = location.pathname.match(/^\/(en|pl)/);
    return match ? match[0] : '/en';
  };

  // Navigate to home page
  // If chat is at root (/), this navigates to chat
  // If landing page exists (chatRoute !== '/'), this navigates to landing page
  const handleLogoClick = () => {
    const localePrefix = getLocalePrefix();
    // Always navigate to root (/) - which will be either chat or landing page depending on config
    navigate(`${localePrefix}/`);
  };

  return (
    <header className="header">
      {/* Skip to main content link for keyboard users */}
      <a href="#main-content" className="skip-to-content">
        {t('accessibility.skipToContent')}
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
            aria-label={t('nav.home')}
            title={t('nav.home')}
          >
            <img src="/AI_logo_blue.svg" alt="Aritficium Informatica Logo" className="logo-image" />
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
            aria-label={t('nav.home')}
            title={t('nav.home')}
          >
            <div className="header-title">{t('header.title')}</div>
          </div>
        </div>

        {/* Desktop Navigation - visible on desktop (≥768px) */}
        {ENABLE_NAVIGATION_MENU && (
          <div className="desktop-navigation-container">
            <DesktopNavigation />
          </div>
        )}

        {/* Language Switcher */}
        <LanguageSwitcher variant="header" />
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