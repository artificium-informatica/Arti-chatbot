import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import CTAButton from './CTAButton';
import './NavigationMenu.css';

interface NavigationMenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  ariaLabel?: string;
}

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

const menuItems: NavigationMenuItem[] = [
  { label: 'About', path: '/about', ariaLabel: 'About us' },
  { label: 'Services', path: '/services', ariaLabel: 'Our services' },
  { label: 'Products', path: '/products', ariaLabel: 'Our products' },
  { label: 'Pricing', path: '/pricing', ariaLabel: 'Pricing information' },
  { label: 'Contact', path: '/contact', ariaLabel: 'Contact us' }
];
// Note: "Chat" removed - now available as CTA button in desktop nav

const NavigationMenu: React.FC<NavigationMenuProps> = ({ isOpen, onClose, triggerRef }) => {
  const menuRef = useRef<HTMLDivElement>(null);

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
        {isOpen ? 'Navigation menu opened' : ''}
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
          <h2 className="nav-menu-title">Menu</h2>
          <button
            className="nav-close-button"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        <div className="nav-menu-items">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `nav-menu-item ${isActive ? 'active' : ''}`
              }
              onClick={onClose}
              aria-label={item.ariaLabel || item.label}
            >
              {item.icon && <span className="nav-item-icon">{item.icon}</span>}
              {item.label}
            </NavLink>
          ))}
          
          {/* CTA Button for mobile users to access chat */}
          <div className="nav-menu-cta">
            <CTAButton className="cta-button-mobile" />
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavigationMenu;
