import React from 'react';
import { NavLink } from 'react-router-dom';
import CTAButton from './CTAButton';
import './DesktopNavigation.css';

interface NavigationItem {
  label: string;
  path: string;
  ariaLabel?: string;
}

interface DesktopNavigationProps {
  items?: NavigationItem[];
}

const defaultNavItems: NavigationItem[] = [
  { label: 'About', path: '/about', ariaLabel: 'About us' },
  { label: 'Services', path: '/services', ariaLabel: 'Our services' },
  { label: 'Products', path: '/products', ariaLabel: 'Our products' },
  { label: 'Pricing', path: '/pricing', ariaLabel: 'Pricing information' },
  { label: 'Contact', path: '/contact', ariaLabel: 'Contact us' }
];

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ items = defaultNavItems }) => {
  return (
    <nav className="desktop-nav" role="navigation" aria-label="Main navigation">
      <ul className="desktop-nav-items">
        {items.map((item) => (
          <li key={item.path} className="desktop-nav-item">
            <NavLink
              to={item.path}
              className={({ isActive }) => 
                `desktop-nav-link ${isActive ? 'active' : ''}`
              }
              aria-label={item.ariaLabel || item.label}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <CTAButton />
    </nav>
  );
};

export default DesktopNavigation;
