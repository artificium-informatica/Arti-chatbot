import React, { useEffect, useRef } from 'react';
import './NavigationMenu.css';

interface NavigationMenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  external?: boolean;
  ariaLabel?: string;
}

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems: NavigationMenuItem[] = [
  { label: 'Chat', path: '#', ariaLabel: 'Return to chat interface' },
  { label: 'About', path: '#about' },
  { label: 'Services', path: '#services' },
  { label: 'Products', path: '#products' },
  { label: 'Pricing', path: '#pricing' },
  { label: 'Contact', path: '#contact' }
];

const NavigationMenu: React.FC<NavigationMenuProps> = ({ isOpen, onClose }) => {
  const menuRef = useRef<HTMLDivElement>(null);

  // Check if current path is active
  const isActive = (path: string): boolean => {
    if (typeof window === 'undefined') return false;
    return window.location.hash === path;
  };

  // Handle navigation
  const handleNavigation = (path: string) => {
    if (typeof window !== 'undefined') {
      window.location.hash = path;
    }
    onClose();
  };

  // ESC key handler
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

  // Focus trap implementation
  useEffect(() => {
    if (!isOpen) return;

    const menuEl = menuRef.current;
    const focusableEls = menuEl?.querySelectorAll<HTMLElement>(
      'a, button, [tabindex]:not([tabindex="-1"])'
    );
    const firstEl = focusableEls?.[0];
    const lastEl = focusableEls?.[focusableEls.length - 1];

    firstEl?.focus(); // Focus first item on open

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
  }, [isOpen]);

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
            <a
              key={item.path}
              href={item.path}
              className={`nav-menu-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavigation(item.path);
              }}
              aria-label={item.ariaLabel || item.label}
            >
              {item.icon && <span className="nav-item-icon">{item.icon}</span>}
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};

export default NavigationMenu;
