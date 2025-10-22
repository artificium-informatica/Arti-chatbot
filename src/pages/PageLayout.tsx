import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import SocialBar from '../components/SocialBar';
import FooterStatic from '../components/FooterStatic';
import { updatePageMeta } from '../services/seoService';
import './PageLayout.css';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords?: string;
  ogTitle?: string;
  ogDescription?: string;
}

const PageLayout: React.FC<PageLayoutProps> = ({ 
  children, 
  className = '',
  seoTitle,
  seoDescription,
  seoKeywords,
  ogTitle,
  ogDescription,
}) => {
  const { i18n } = useTranslation();
  
  // Scroll to top and update SEO when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // Map i18n language code to Open Graph locale format
    const ogLocale = i18n.language === 'pl' ? 'pl_PL' : 'en_US';
    
    // Update page meta tags for SEO
    updatePageMeta({
      title: seoTitle,
      description: seoDescription,
      keywords: seoKeywords,
      ogTitle,
      ogDescription,
      locale: ogLocale,
    });
  }, [seoTitle, seoDescription, seoKeywords, ogTitle, ogDescription, i18n.language]);

  return (
    <div className={`page-layout ${className}`}>
      <Header />
      <main className="page-content">
        <div className="page-body">
          {children}
        </div>
      </main>
      <SocialBar />
      <FooterStatic />
    </div>
  );
};

export default PageLayout;
