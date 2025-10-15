import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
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

function App() {
  const location = useLocation();
  
  // Check if static pages are enabled
  const staticPagesEnabled = import.meta.env.VITE_ENABLE_STATIC_PAGES !== 'false';

  // Update SEO based on current route
  useEffect(() => {
    const path = location.pathname;
    
    // Update meta tags for home page
    if (path === '/') {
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

  // If static pages are disabled, always show chat
  if (!staticPagesEnabled) {
    return <ChatLayout />;
  }

  // Render routes
  return (
    <Routes>
      <Route path="/" element={<ChatLayout />} />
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

export default App;
