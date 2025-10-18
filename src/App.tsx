import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import ChatArea from './components/ChatArea';
import MessageInput from './components/MessageInput';
import SocialBar from './components/SocialBar';
import Footer from './components/Footer';
import ChatProvider from './contexts/ChatContext';
import ModelSelectionProvider from './contexts/ModelSelectionContext';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProductsPage from './pages/ProductsPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import LandingPage from './pages/LandingPage';
import { updatePageMeta, pageSEO } from './services/seoService';
import './App.css';

// Chat Layout Component
const ChatLayout = () => (
  <ModelSelectionProvider>
    <ChatProvider>
      <div className="app">
        <Header />
        <ChatArea />
        <MessageInput />
        <SocialBar />
        <Footer />
      </div>
    </ChatProvider>
  </ModelSelectionProvider>
);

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
  
  // Get configurable chat route (defaults to '/')
  const chatRoute = import.meta.env.VITE_CHAT_ROUTE || '/';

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
    if (path.endsWith('/') && chatRoute !== '/') {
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
  }, [location, chatRoute]);

  // If static pages are disabled, always show chat
  if (!staticPagesEnabled) {
    return <ChatLayout />;
  }

  // Render routes for this locale
  return (
    <Routes>
      {/* Chat route (configurable, defaults to '/') */}
      <Route path={chatRoute} element={<ChatLayout />} />
      
      {/* Landing page - only show if chat is NOT at root */}
      {chatRoute !== '/' && <Route path="/" element={<LandingPage />} />}
      
      {/* Static pages */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/contact" element={<ContactPage />} />
      
      {/* 404 Fallback - redirect to chat route */}
      <Route path="*" element={<Navigate to={chatRoute} replace />} />
    </Routes>
  );
}

function App() {
  // Render locale-based routes
  return (
    <Routes>
      <Route path="/en/*" element={<LocalizedApp locale="en" />} />
      <Route path="/pl/*" element={<LocalizedApp locale="pl" />} />
      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
