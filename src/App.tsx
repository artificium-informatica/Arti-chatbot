import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import WidgetLayout from './components/WidgetLayout';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProductsPage from './pages/ProductsPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import LandingPage from './pages/LandingPage';
import { updatePageMeta, pageSEO } from './services/seoService';
import './App.css';

// Root redirect component for language detection
function RootRedirect() {
  const { i18n } = useTranslation();
  const savedLocale = localStorage.getItem('user-locale');
  const browserLang = navigator.language.toLowerCase();
  
  let targetLocale = 'en';
  
  if (savedLocale && ['en', 'pl'].includes(savedLocale)) {
    targetLocale = savedLocale;
  } else if (browserLang.startsWith('pl')) {
    targetLocale = 'pl';
  }
  
  localStorage.setItem('user-locale', targetLocale);
  i18n.changeLanguage(targetLocale);
  
  return <Navigate to={`/${targetLocale}/`} replace />;
}

// Localized app wrapper
interface LocalizedAppProps {
  locale: string;
}

function LocalizedApp({ locale }: LocalizedAppProps) {
  const { i18n } = useTranslation();
  const location = useLocation();
  
  // Check if static pages are enabled
  const staticPagesEnabled = import.meta.env.VITE_ENABLE_STATIC_PAGES !== 'false';

  // Update language and document attributes
  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
      localStorage.setItem('user-locale', locale);
    }
    document.documentElement.lang = locale;
  }, [locale, i18n]);

  // Update SEO based on current route
  useEffect(() => {
    const path = location.pathname;
    
    // Update meta tags for home/landing page
    if (path.endsWith('/')) {
      updatePageMeta({
        title: pageSEO.home.title,
        description: pageSEO.home.description,
        keywords: pageSEO.home.keywords,
        ogTitle: pageSEO.home.ogTitle,
        ogDescription: pageSEO.home.ogDescription,
      });
    }

    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  // If static pages are disabled, redirect to home
  if (!staticPagesEnabled) {
    return <Navigate to="/" replace />;
  }

  // Render routes for this locale
  return (
    <Routes>
      {/* Landing page at root */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Static pages */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/contact" element={<ContactPage />} />
      
      {/* 404 Fallback - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  // Render locale-based routes
  return (
    <Routes>
      {/*
        Widget route: serves the iframe content for the embeddable widget.
        This route is accessed via the widget.js launcher script and is not locale-prefixed.
        Do not remove or restrict this route unless you are deprecating the widget integration.
      */}
      <Route path="/widget" element={<WidgetLayout />} />
      
      <Route path="/en/*" element={<LocalizedApp locale="en" />} />
      <Route path="/pl/*" element={<LocalizedApp locale="pl" />} />
      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
