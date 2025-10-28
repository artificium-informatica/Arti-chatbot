import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// import CTAButton from './CTAButton';
import './DesktopNavigation.css';

interface NavigationItem {
  labelKey: string;
  path: string;
  ariaLabelKey?: string;
}

interface DesktopNavigationProps {
  items?: NavigationItem[];
}

const defaultNavItems: NavigationItem[] = [
  { labelKey: 'nav.about', path: '/about', ariaLabelKey: 'nav.about' },
  { labelKey: 'nav.services', path: '/services', ariaLabelKey: 'nav.services' },
  { labelKey: 'nav.products', path: '/products', ariaLabelKey: 'nav.products' },
  { labelKey: 'nav.pricing', path: '/pricing', ariaLabelKey: 'nav.pricing' },
  { labelKey: 'nav.contact', path: '/contact', ariaLabelKey: 'nav.contact' }
];

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ items = defaultNavItems }) => {
  const { t } = useTranslation('common');
  const location = useLocation();

  // Extract locale from path
  const getLocalePrefix = () => {
    const match = location.pathname.match(/^\/(en|pl)/);
    return match ? match[0] : '/en';
  };

  const localePrefix = getLocalePrefix();

  return (
    <nav className="desktop-nav" role="navigation" aria-label="Main navigation">
      <ul className="desktop-nav-items">
        {items.map((item) => (
          <li key={item.path} className="desktop-nav-item">
            <NavLink
              to={`${localePrefix}${item.path}`}
              className={({ isActive }) => 
                `desktop-nav-link ${isActive ? 'active' : ''}`
              }
              aria-label={item.ariaLabelKey ? t(item.ariaLabelKey) : t(item.labelKey)}
            >
              {t(item.labelKey)}
            </NavLink>
          </li>
        ))}
      </ul>
      {/* <CTAButton /> */}
    </nav>
  );
};

export default DesktopNavigation;
