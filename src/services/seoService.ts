// SEO Service - Manages dynamic meta tags, titles, and structured data
// 
// NOTE: SEO metadata has been migrated to i18n localization.
// All page-specific SEO content (title, description, keywords, ogTitle, ogDescription)
// is now stored in locale-specific JSON files under src/locales/{lang}/*.json
// Each page accesses localized SEO data using t('seo.title'), t('seo.description'), etc.
// 
// The pageSEO object below is kept for backwards compatibility but is no longer used.

interface PageMeta {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
  locale?: string;
}

interface SEOConfig {
  siteName: string;
  siteUrl: string;
  defaultImage: string;
  twitterHandle?: string;
  locale: string;
}

const seoConfig: SEOConfig = {
  siteName: 'Artificium Informatica',
  siteUrl: 'https://artificiuminformatica.pl',
  defaultImage: '/og_image.jpg',
  locale: 'pl_PL', // Default locale, overridden by page-specific locale
};

/**
 * Company information for structured data
 */
export const companyInfo = {
  name: 'Artificium Informatica',
  legalName: 'Artificium Informatica',
  foundingDate: '2024',
  email: 'contact@artificiuminformatica.pl',
  address: {
    streetAddress: 'Sportowa 26',
    addressLocality: 'Banino',
    postalCode: '80-297',
    addressCountry: 'PL',
  },
  founder: {
    name: 'Krzysztof Kućmierz',
    linkedin: 'https://www.linkedin.com/in/krzysztofkucmierz/',
  },
  socialMedia: {
    linkedin: 'https://www.linkedin.com/company/artificium-informatica',
    github: 'https://github.com/krzysztofkucmierz',
  },
  description: 'Artificium Informatica specializes in AI and software solutions. We help small and medium-sized companies turn AI technology into a real competitive advantage — making operations faster, smarter, and more efficient.',
};

/**
 * Updates the document title and meta tags for SEO
 */
export const updatePageMeta = (pageMeta: PageMeta): void => {
  const {
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    canonicalUrl,
    locale,
  } = pageMeta;

  // Determine the locale to use (fallback to default if not provided)
  const pageLocale = locale || seoConfig.locale;

  // Update title
  document.title = title;

  // Update or create meta description
  updateMetaTag('name', 'description', description);

  // Update keywords if provided (and not just the translation key fallback)
  if (keywords && keywords.trim() !== '' && !keywords.startsWith('seo.')) {
    updateMetaTag('name', 'keywords', keywords);
  }

  // Update canonical URL - strip query parameters to avoid duplicate content issues
  // Always use clean URL without query params (like ?ref=something)
  const canonical = canonicalUrl || `${seoConfig.siteUrl}${window.location.pathname}`.split('?')[0];
  updateLinkTag('canonical', canonical);

  // Open Graph tags
  updateMetaTag('property', 'og:title', ogTitle || title);
  updateMetaTag('property', 'og:description', ogDescription || description);
  updateMetaTag('property', 'og:image', ogImage ? `${seoConfig.siteUrl}${ogImage}` : `${seoConfig.siteUrl}${seoConfig.defaultImage}`);
  updateMetaTag('property', 'og:url', canonical);
  updateMetaTag('property', 'og:type', 'website');
  updateMetaTag('property', 'og:site_name', seoConfig.siteName);
  updateMetaTag('property', 'og:locale', pageLocale);

  // Twitter Card tags
  updateMetaTag('name', 'twitter:card', 'summary_large_image');
  updateMetaTag('name', 'twitter:title', ogTitle || title);
  updateMetaTag('name', 'twitter:description', ogDescription || description);
  updateMetaTag('name', 'twitter:image', ogImage ? `${seoConfig.siteUrl}${ogImage}` : `${seoConfig.siteUrl}${seoConfig.defaultImage}`);
  if (seoConfig.twitterHandle) {
    updateMetaTag('name', 'twitter:site', seoConfig.twitterHandle);
  }
};

/**
 * Helper function to update or create meta tags
 */
const updateMetaTag = (attribute: string, attributeValue: string, content: string): void => {
  let element = document.querySelector(`meta[${attribute}="${attributeValue}"]`);
  
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, attributeValue);
    document.head.appendChild(element);
  }
  
  element.setAttribute('content', content);
};

/**
 * Helper function to update or create link tags
 */
const updateLinkTag = (rel: string, href: string): void => {
  let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
  
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  
  element.setAttribute('href', href);
};

/**
 * Add structured data (JSON-LD) to the page
 */
export const addStructuredData = (data: object): void => {
  // Remove existing structured data script if any
  const existingScript = document.querySelector('script[type="application/ld+json"]');
  if (existingScript) {
    existingScript.remove();
  }

  // Create and append new structured data
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
};

/**
 * Page-specific SEO configurations
 */
export const pageSEO = {
  home: {
    title: 'Artificium Informatica - AI-First Development Partner | Custom AI Solutions',
    description: 'Artificium Informatica specializes in AI and software solutions. We help small and medium-sized companies turn AI technology into a real competitive advantage — making operations faster, smarter, and more efficient.',
    keywords: 'AI solutions, artificial intelligence, custom AI development, conversational AI for websites, OpenAI integration, AI consulting Poland, chatbot for small business',
    ogTitle: 'Artificium Informatica - Your AI-First Development Partner',
    ogDescription: 'Transform your business with custom AI solutions. Expert AI development, conversational AI consulting, and intelligent automation.',
  },
  about: {
    title: 'About Us - AI Solutions Company | Artificium Informatica',
    description: 'Learn about Artificium Informatica - a modern Polish software company specializing in custom AI applications. Founded in 2024 by industry veteran Krzysztof Kućmierz, we\'re your AI-first development partner.',
    keywords: 'AI company Poland, AI development team, conversational AI experts, Google Certified ML Engineer, AI consulting',
    ogTitle: 'About Artificium Informatica - AI Development Experts',
    ogDescription: 'Meet the team behind innovative AI solutions. Over 18 years of software expertise combined with cutting-edge AI technology.',
  },
  services: {
    title: 'AI Development Services | Custom Solutions | Artificium Informatica',
    description: 'Comprehensive AI-driven software solutions: Custom AI applications, SaaS platforms, enterprise systems, and technical consulting. From discovery to deployment with expert guidance.',
    keywords: 'AI development services, custom AI applications, SaaS development, enterprise AI, OpenAI integration, conversational AI for websites, chatbot for small business',
    ogTitle: 'AI Development Services - Custom Solutions & Consulting',
    ogDescription: 'Transform your business with our AI services: Custom applications, intelligent automation, and strategic consulting.',
  },
  products: {
    title: 'AI Products - Virtual Assistant & Audit Tools | Artificium Informatica',
    description: 'Ready-to-deploy AI-powered products: Arti Virtual Assistant for customer engagement, Java Code Audit for security, and Network Infrastructure Audit for optimization.',
    keywords: 'chatbot for small business, Arti chatbot, Java code audit, network audit, AI products, business automation, RAG technology',
    ogTitle: 'AI-Powered Products - Virtual Assistant & Audit Solutions',
    ogDescription: 'Deploy powerful AI solutions today: Customizable virtual assistants, automated code audits, and network analysis tools.',
  },
  pricing: {
    title: 'Transparent Pricing - AI Development Costs | Artificium Informatica',
    description: 'Clear, transparent pricing for AI development projects. Free consultation, flexible engagement models, and comprehensive support. Every project includes testing, documentation, and 90-day warranty.',
    keywords: 'AI development pricing, software development costs, AI consulting rates, transparent pricing, project estimates',
    ogTitle: 'AI Development Pricing - Transparent & Flexible',
    ogDescription: 'Get clear pricing for your AI project. Free consultation, flexible models, and comprehensive warranties included.',
  },
  contact: {
    title: 'Contact Us - Get Started with AI Solutions | Artificium Informatica',
    description: 'Ready to transform your business with AI? Contact Artificium Informatica for a free consultation. Email us or book a call to discuss your project requirements.',
    keywords: 'contact AI company, AI consultation, book consultation, AI project inquiry, get in touch',
    ogTitle: 'Contact Artificium Informatica - Start Your AI Project',
    ogDescription: 'Get in touch for a free AI consultation. Let\'s discuss how we can transform your business with intelligent solutions.',
  },
};

export default {
  updatePageMeta,
  addStructuredData,
  pageSEO,
  seoConfig,
};
