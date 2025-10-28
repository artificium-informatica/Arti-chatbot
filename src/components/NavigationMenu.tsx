import React, { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// import CTAButton from './CTAButton';
import './NavigationMenu.css';

interface NavigationMenuItem {
  labelKey: string;
  path: string;
  icon?: React.ReactNode;
  ariaLabelKey?: string;
}

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

const menuItems: NavigationMenuItem[] = [
  { labelKey: 'nav.about', path: '/about', ariaLabelKey: 'nav.about' },
  { labelKey: 'nav.services', path: '/services', ariaLabelKey: 'nav.services' },
  { labelKey: 'nav.products', path: '/products', ariaLabelKey: 'nav.products' },
  { labelKey: 'nav.pricing', path: '/pricing', ariaLabelKey: 'nav.pricing' },
  { labelKey: 'nav.contact', path: '/contact', ariaLabelKey: 'nav.contact' }
];
// Note: "Chat" removed - now available as CTA button in desktop nav

const NavigationMenu: React.FC<NavigationMenuProps> = ({ isOpen, onClose, triggerRef }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation('common');
  const location = useLocation();

  // Extract locale from path
  const getLocalePrefix = () => {
    const match = location.pathname.match(/^\/(en|pl)/);
    return match ? match[0] : '/en';
  };

  const localePrefix = getLocalePrefix();

  // ESC key handler
  // Accessibility: Provides keyboard escape mechanism (WCAG 2.1.2 - No Keyboard Trap)
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Body scroll lock with animation timing
  // Accessibility: Prevents confusing scroll behavior behind modal (WCAG 2.4.3 - Focus Order)
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        document.body.style.overflow = 'hidden';
      });
    } else {
      setTimeout(() => {
        document.body.style.overflow = '';
      }, 300); // Match menu animation duration
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus trap implementation with focus return
  // Accessibility: Traps Tab/Shift+Tab within menu, returns focus on close (WCAG 2.4.3, 2.1.2)
  useEffect(() => {
    if (!isOpen) {
      // Return focus to hamburger button when menu closes
      // This provides clear feedback to keyboard users about where they are
      if (triggerRef?.current) {
        triggerRef.current.focus();
      }
      return;
    }

    const menuEl = menuRef.current;
    const focusableEls = menuEl?.querySelectorAll<HTMLElement>(
      'a, button, [tabindex]:not([tabindex="-1"])'
    );
    const firstEl = focusableEls?.[0];
    const lastEl = focusableEls?.[focusableEls.length - 1];

    // Auto-focus first element when menu opens
    firstEl?.focus();

    // Handle Tab key to create focus trap
    // When Shift+Tab on first element → jump to last
    // When Tab on last element → jump to first
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl?.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl?.focus();
      }
    };

    menuEl?.addEventListener('keydown', handleTab);
    return () => menuEl?.removeEventListener('keydown', handleTab);
  }, [isOpen, triggerRef]);

  if (!isOpen) return null;

  return (
    <>
      {/* Screen reader announcement */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {isOpen ? t('accessibility.toggleMenu') : ''}
      </div>

      {/* Backdrop */}
      <div
        className={`nav-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        onTouchEnd={onClose}
        aria-hidden="true"
      />

      {/* Menu */}
      <nav
        ref={menuRef}
        id="navigation-menu"
        className={`nav-menu ${isOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Main navigation"
        aria-hidden={!isOpen}
      >
        <div className="nav-menu-header">
          <h2 className="nav-menu-title">{t('nav.home')}</h2>
          <button
            className="nav-close-button"
            onClick={onClose}
            aria-label={t('accessibility.closeModal')}
          >
            ×
          </button>
        </div>

        <div className="nav-menu-items">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={`${localePrefix}${item.path}`}
              className={({ isActive }) => 
                `nav-menu-item ${isActive ? 'active' : ''}`
              }
              onClick={onClose}
              aria-label={item.ariaLabelKey ? t(item.ariaLabelKey) : t(item.labelKey)}
            >
              {item.icon && <span className="nav-item-icon">{item.icon}</span>}
              {t(item.labelKey)}
            </NavLink>
          ))}
          
          {/* CTA Button for mobile users to access chat 
          <div className="nav-menu-cta">
            <CTAButton className="cta-button-mobile" />
          </div>
          */}
        </div>
      </nav>
    </>
  );
};

export default NavigationMenu;
