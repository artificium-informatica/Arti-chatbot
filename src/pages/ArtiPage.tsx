import React, { useState } from 'react';
import LegalInfoModal from '../components/LegalInfoModal';
import './ArtiPage.css';

type LegalLocale = 'pl' | 'en';

const ArtiPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [legalModalState, setLegalModalState] = useState<{ open: boolean; locale: LegalLocale }>({ 
    open: false, 
    locale: 'en' 
  });

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Create mailto link with pre-filled subject and body
      const subject = encodeURIComponent('Arti Product - Early Access Request');
      const body = encodeURIComponent(`I want to join Arti mailing list and receive news and updates about Arti.\n\nEmail: ${email}\n\nThank you!`);
      const mailtoLink = `mailto:contact@artificiuminformatica.pl?subject=${subject}&body=${body}`;
      
      // Open mailto link
      window.location.href = mailtoLink;
      
      // Show success message
      setSubmitStatus('success');
      setEmail('');
    } catch (error) {
      console.error('Subscription error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openLegal = (locale: LegalLocale) => {
    setLegalModalState({ open: true, locale });
  };

  const closeLegal = () => setLegalModalState(prev => ({ ...prev, open: false }));

  return (
    <>
      <div className="arti-page">
        {/* HERO SECTION */}
        <section className="arti-hero">
          <h1 className="arti-headline">
            Turn your website visitors into conversations.
          </h1>
          <p className="arti-subheadline">
            Smart AI chatbot that engages, qualifies leads, and saves time
          </p>

          <div className="arti-mockup">
            <img 
              src="/arti_chatbot_screenshot.png" 
              alt="Arti Chatbot Widget Preview" 
              className="arti-mockup-image"
            />
          </div>

          <div className="arti-hero-ctas">
            <a 
              href="https://artificiuminformatica.pl" 
              target="_blank" 
              rel="noopener noreferrer"
              className="arti-cta-primary"
            >
              See Arti in Action
            </a>
            <a 
              href="https://cal.com/krzysztof-kucmierz" 
              target="_blank" 
              rel="noopener noreferrer"
              className="arti-cta-primary"
            >
              Contact Us
            </a>
          </div>
        </section>

        {/* FEATURES / BENEFITS SECTION */}
        <section className="arti-final-cta">
          <h2 className="arti-final-headline">
            Why is he an ideal assistant for your company website? 
          </h2>
        </section>
        <section className="arti-features">      
          <div className="arti-feature">
            <div className="arti-feature-icon">💬</div>
            <h3>Answers questions instantly</h3>
            <p>Engage visitors with immediate, intelligent responses</p>
          </div>

          <div className="arti-feature">
            <div className="arti-feature-icon">📈</div>
            <h3>Learns everything about your company, products and services</h3>
            <p>Understands your customer needs and provides the most relevant information</p>
          </div>

          <div className="arti-feature">
            <div className="arti-feature-icon">⚙️</div>
            <h3>Immediate results</h3>
            <p>Add to your website with a single script tag to serve customers 24/7. Customize for your specific use case</p>
          </div>

        </section>

        {/* DEMO PREVIEW SECTION */}
        <section className="arti-demo">
          <div className="arti-demo-content">
            <div className="arti-demo-visual">
              <img 
                src="/Arti_icon.png" 
                alt="Arti chatbot greeting visitors" 
                className="arti-demo-image"
              />
              <div className="arti-demo-bubble">
                <p>👋 Hi! I'm Arti, your AI assistant.</p>
                <p>How can I help you today?</p>
              </div>
            </div>
            <p className="arti-demo-caption">
              See how it greets your visitors
            </p>
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="arti-final-cta" id="notify-section">
          <h2 className="arti-final-headline">
            Stay in the loop — be first to hear news and updates about Arti.
          </h2>
          
          <form onSubmit={handleEmailSubmit} className="arti-email-form">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSubmitting}
              className="arti-email-input"
            />
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="arti-notify-button"
            >
              {isSubmitting ? 'Sending...' : 'Notify Me'}
            </button>
          </form>

          {submitStatus === 'success' && (
            <p className="arti-submit-message arti-submit-success">
              ✓ Thank you! You subscribed to receive e-mail news and updates about Arti.
            </p>
          )}

          {submitStatus === 'error' && (
            <p className="arti-submit-message arti-submit-error">
              Something went wrong. Please try again or contact us directly.
            </p>
          )}

          <p className="arti-contact-link">
            Want to partner or ask a question?{' '}
            <a 
              href="https://cal.com/krzysztof-kucmierz" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Contact Us
            </a>
          </p>
        </section>

        {/* FOOTER */}
        <footer className="arti-footer">
          <p className="arti-footer-text">
            © 2025 Artificium Informatica. All rights reserved.
          </p>
          <div className="arti-footer-links">
            <button 
              onClick={() => openLegal('en')}
              className="arti-footer-link"
            >
              Privacy Policy
            </button>
          </div>
        </footer>
      </div>

      <LegalInfoModal
        isOpen={legalModalState.open}
        onClose={closeLegal}
        filePath={legalModalState.locale === 'pl' ? '/legal_info_pl.md' : '/legal_info_en.md'}
        locale={legalModalState.locale}
      />
    </>
  );
};

export default ArtiPage;
