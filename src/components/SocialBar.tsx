import React, { useState, useMemo } from 'react';
import { getSocialLinks } from '../services/socialConfigService';
import './SocialBar.css';

const SocialBar: React.FC = () => {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  // Get configured social links (Phase 2: from config service)
  const socialLinks = useMemo(() => getSocialLinks(), []);

  return (
    <div className="social-bar">
      <div className="social-bar-content">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          const isHovered = hoveredIcon === link.id;

          return (
            <a
              key={link.id}
              href={link.href}
              className="social-icon-link"
              aria-label={link.ariaLabel}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              onMouseEnter={() => setHoveredIcon(link.id)}
              onMouseLeave={() => setHoveredIcon(null)}
              onFocus={() => setHoveredIcon(link.id)}
              onBlur={() => setHoveredIcon(null)}
              style={{
                color: isHovered ? link.hoverColor : undefined,
              }}
            >
              <Icon className="social-icon" />
              <span className="social-tooltip" data-visible={isHovered}>
                {link.tooltip}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default SocialBar;
