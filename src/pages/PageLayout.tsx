import React, { useEffect } from 'react';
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
  // Scroll to top and update SEO when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // Update page meta tags for SEO
    updatePageMeta({
      title: seoTitle,
      description: seoDescription,
      keywords: seoKeywords,
      ogTitle,
      ogDescription,
    });
  }, [seoTitle, seoDescription, seoKeywords, ogTitle, ogDescription]);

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
