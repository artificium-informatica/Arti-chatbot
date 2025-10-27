import { FaPhone, FaEnvelope, FaCalendar, FaFacebook, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import type { IconType } from 'react-icons';

// Maximum number of visible icons in the SocialBar
export const MAX_VISIBLE_ICONS = 4;

// Interface for social link configuration
export interface SocialLink {
  id: string;
  icon: IconType;
  label: string;
  href: string;
  tooltip: string;
  hoverColor: string;
  ariaLabel: string;
  external: boolean;
}

// Icon registry with all available icons
interface IconDefinition {
  id: string;
  icon: IconType;
  label: string;
  tooltip: string;
  hoverColor: string;
  external: boolean;
  getHref: () => string;
  getAriaLabel: () => string;
}

const ICON_REGISTRY: Record<string, IconDefinition> = {
  phone: {
    id: 'phone',
    icon: FaPhone,
    label: 'Phone',
    tooltip: 'Call: +48 123 456 789',
    hoverColor: '#1976d2',
    external: false,
    getHref: () => {
      const phone = import.meta.env.VITE_SOCIAL_PHONE || '+48123456789';
      return `tel:${phone.replace(/\s/g, '')}`;
    },
    getAriaLabel: () => {
      const phone = import.meta.env.VITE_SOCIAL_PHONE || '+48 123 456 789';
      return `Call us at ${phone}`;
    },
  },
  email: {
    id: 'email',
    icon: FaEnvelope,
    label: 'Email',
    tooltip: 'Email us',
    hoverColor: '#1976d2',
    external: false,
    getHref: () => {
      const email = import.meta.env.VITE_SOCIAL_EMAIL || 'contact@artificiuminformatica.pl';
      const subject = import.meta.env.VITE_SOCIAL_EMAIL_SUBJECT || 'Customer Inquiry routed by Virtual Assistant';
      return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    },
    getAriaLabel: () => {
      const email = import.meta.env.VITE_SOCIAL_EMAIL || 'contact@artificiuminformatica.pl';
      return `Send us an email at ${email}`;
    },
  },
  video: {
    id: 'video',
    icon: FaCalendar,
    label: 'Video Call',
    tooltip: 'Book an online meeting with our expert',
    hoverColor: '#16a34a',
    external: true,
    getHref: () => {
      return import.meta.env.VITE_SOCIAL_BOOK_VIDEO_URL || 'https://cal.com/krzysztof-kucmierz';
    },
    getAriaLabel: () => 'Book an online meeting with our expert',
  },
  facebook: {
    id: 'facebook',
    icon: FaFacebook,
    label: 'Facebook',
    tooltip: 'Visit our Facebook',
    hoverColor: '#1877f2',
    external: true,
    getHref: () => {
      return import.meta.env.VITE_SOCIAL_FACEBOOK || 'https://facebook.com/';
    },
    getAriaLabel: () => 'Visit our Facebook page',
  },
  instagram: {
    id: 'instagram',
    icon: FaInstagram,
    label: 'Instagram',
    tooltip: 'Visit our Instagram',
    hoverColor: '#E4405F',
    external: true,
    getHref: () => {
      return import.meta.env.VITE_SOCIAL_INSTAGRAM || 'https://instagram.com/';
    },
    getAriaLabel: () => 'Visit our Instagram profile',
  },
  linkedin: {
    id: 'linkedin',
    icon: FaLinkedin,
    label: 'LinkedIn',
    tooltip: 'Visit our LinkedIn',
    hoverColor: '#0077b5',
    external: true,
    getHref: () => {
      return import.meta.env.VITE_SOCIAL_LINKEDIN || 'https://www.linkedin.com/company/artificium-informatica';
    },
    getAriaLabel: () => 'Visit our LinkedIn page',
  },
  github: {
    id: 'github',
    icon: FaGithub,
    label: 'GitHub',
    tooltip: 'Visit our GitHub',
    hoverColor: '#333',
    external: true,
    getHref: () => {
      return import.meta.env.VITE_SOCIAL_GITHUB || 'https://github.com/';
    },
    getAriaLabel: () => 'Visit our GitHub profile',
  },
};

// Default icon order (Phase 1 sequence)
const DEFAULT_ICON_ORDER: string[] = ['phone', 'email', 'facebook', 'instagram'];

/**
 * Parse and validate icon order from environment variable
 * @returns Array of valid icon IDs, limited to MAX_VISIBLE_ICONS
 */
function getIconOrder(): string[] {
  const envOrder = import.meta.env.VITE_SOCIAL_ICONS_ORDER;

  if (!envOrder || typeof envOrder !== 'string') {
    return DEFAULT_ICON_ORDER;
  }

  // Parse comma-separated list
  const iconIds = envOrder
    .split(',')
    .map(id => id.trim().toLowerCase())
    .filter(id => id.length > 0);

  // Validate and filter
  const validIconIds = iconIds.filter(id => {
    if (ICON_REGISTRY[id]) {
      return true;
    } else {
      console.warn(`[SocialBar] Invalid icon ID in configuration: "${id}". Skipping.`);
      return false;
    }
  });

  // If no valid icons, use default
  if (validIconIds.length === 0) {
    console.warn('[SocialBar] No valid icons configured. Using default order.');
    return DEFAULT_ICON_ORDER;
  }

  // Enforce maximum limit
  if (validIconIds.length > MAX_VISIBLE_ICONS) {
    console.info(
      `[SocialBar] More than ${MAX_VISIBLE_ICONS} icons configured (${validIconIds.length}). ` +
      `Displaying first ${MAX_VISIBLE_ICONS} only.`
    );
    return validIconIds.slice(0, MAX_VISIBLE_ICONS);
  }

  return validIconIds;
}

/**
 * Get configured social links for display
 * @returns Array of SocialLink objects ready for rendering
 */
export function getSocialLinks(): SocialLink[] {
  const iconOrder = getIconOrder();

  return iconOrder.map(iconId => {
    const definition = ICON_REGISTRY[iconId];
    return {
      id: definition.id,
      icon: definition.icon,
      label: definition.label,
      href: definition.getHref(),
      tooltip: definition.tooltip,
      hoverColor: definition.hoverColor,
      ariaLabel: definition.getAriaLabel(),
      external: definition.external,
    };
  });
}

/**
 * Get list of all available icon IDs
 * @returns Array of valid icon IDs that can be used in configuration
 */
export function getAvailableIconIds(): string[] {
  return Object.keys(ICON_REGISTRY);
}
