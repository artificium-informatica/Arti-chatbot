import { useState, useEffect } from 'react';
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

// Type for available routes
type Route = '' | 'about' | 'services' | 'products' | 'pricing' | 'contact';

function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>('');
  
  // Check if static pages are enabled
  const staticPagesEnabled = import.meta.env.VITE_ENABLE_STATIC_PAGES !== 'false';
  
  // Get default view from environment variable
  const defaultView = (import.meta.env.VITE_DEFAULT_VIEW || 'chat') as Route | 'chat';

  // Update SEO for home/chat page when on root route
  useEffect(() => {
    if (currentRoute === '') {
      updatePageMeta({
        title: pageSEO.home.title,
        description: pageSEO.home.description,
        keywords: pageSEO.home.keywords,
        ogTitle: pageSEO.home.ogTitle,
        ogDescription: pageSEO.home.ogDescription,
      });
    }
  }, [currentRoute]);

  // Handle hash changes for navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) as Route; // Remove the '#'
      
      // If static pages are disabled, always show chat
      if (!staticPagesEnabled) {
        setCurrentRoute('');
        return;
      }

      // Valid routes
      const validRoutes: Route[] = ['', 'about', 'services', 'products', 'pricing', 'contact'];
      
      if (validRoutes.includes(hash)) {
        setCurrentRoute(hash);
        
        // Scroll to top when navigating to static pages
        if (hash !== '') {
          // Use requestAnimationFrame to ensure DOM is updated before scrolling
          requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
      } else {
        // Invalid route, redirect to default
        setCurrentRoute('');
        window.location.hash = '';
      }
    };

    // Set initial route based on default view or current hash
    const initialHash = window.location.hash.slice(1) as Route;
    if (staticPagesEnabled && initialHash) {
      handleHashChange();
    } else if (defaultView !== 'chat') {
      window.location.hash = defaultView;
      setCurrentRoute(defaultView as Route);
    }

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [staticPagesEnabled, defaultView]);

  // Render static page if route matches
  if (staticPagesEnabled && currentRoute) {
    switch (currentRoute) {
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'products':
        return <ProductsPage />;
      case 'pricing':
        return <PricingPage />;
      case 'contact':
        return <ContactPage />;
    }
  }

  // Default: render chat interface
  return (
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
}

export default App;
