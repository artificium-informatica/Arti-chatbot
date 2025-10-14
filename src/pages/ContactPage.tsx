import React from 'react';
import PageLayout from './PageLayout';
import { pageSEO } from '../services/seoService';
import './ContactPage.css';

const ContactPage: React.FC = () => {
  return (
    <PageLayout 
      className="contact-page"
      seoTitle={pageSEO.contact.title}
      seoDescription={pageSEO.contact.description}
      seoKeywords={pageSEO.contact.keywords}
      ogTitle={pageSEO.contact.ogTitle}
      ogDescription={pageSEO.contact.ogDescription}
    >
      <section className="cta-section">
        <h1>Contact Artificium Informatica - Start Your AI Project</h1>
        <h2>Ready to Start?</h2>
        <p className="cta-intro">
            Ready to transform your business with AI-powered solutions?
        </p>            
        <p className="cta-intro">
            Choose your preferred way to connect:
        </p>
        
        <div className="cta-options">
          <div className="cta-option">
            <div className="cta-icon">📧</div>
            <h3>Send Us an Email</h3>
            <p>
              <a href="mailto:krzysztof.kucmierz@artificiuminformatica.pl">
                krzysztof.kucmierz@artificiuminformatica.pl
              </a>
            </p>
            <p className="cta-option-note">
              Include a brief description of your project
            </p>
          </div>
          
          <div className="cta-option">
            <div className="cta-icon">📅</div>
            <h3>Book a Call</h3>
            <p>
              <a 
                href="https://cal.com/krzysztof-kucmierz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="cta-booking-link"
              >
                Schedule Online Meeting
              </a>
            </p>
            <p className="cta-option-note">
              Free 1-hour consultation available
            </p>
          </div>
        </div>
      </section>

      <div className="contact-content">
        <section className="contact-info-section">
          <h2>Get in Touch</h2>
          
          <div className="contact-card">
            <div className="contact-icon">📧</div>
            <h3>Email</h3>
            <p className="contact-detail">
              <a href="mailto:krzysztof.kucmierz@artificiuminformatica.pl">
                krzysztof.kucmierz@artificiuminformatica.pl
              </a>
            </p>
            <p className="contact-note">
              We typically respond within 24 hours
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">💼</div>
            <h3>LinkedIn</h3>
            <p className="contact-detail">
              <a 
                href="https://www.linkedin.com/in/krzysztofkucmierz/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Krzysztof Kućmierz
              </a>
            </p>
            <p className="contact-note">
              Connect with our founder
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">🐙</div>
            <h3>GitHub</h3>
            <p className="contact-detail">
              <a 
                href="https://github.com/krzysztofkucmierz" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                @krzysztofkucmierz
              </a>
            </p>
            <p className="contact-note">
              Explore our open-source projects
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">🌍</div>
            <h3>Location</h3>
            <p className="contact-detail">
              Banino, Gdańsk Area, Poland
            </p>
            <p className="contact-note">
              European timezone (CET/CEST)
            </p>
          </div>
        </section>
      </div>

      <section className="faq-section">
        <h2>Quick Questions</h2>
        
        <div className="faq-item">
          <h3>What projects do you take on?</h3>
          <p>
            We specialize in custom AI applications, SaaS Applications, and enterprise software. 
            We are intrested even in small projects and are eager to help small companies to grow. We're interested in applying 
            prower of AI to deliver significant value.
          </p>
        </div>

        <div className="faq-item">
          <h3>Do you work with startups?</h3>
          <p>
            Yes! We love working with innovative startups. We offer flexible payment terms 
            and can discuss equity arrangements for the right partnership.
          </p>
        </div>

        <div className="faq-item">
          <h3>What's your availability?</h3>
          <p>
            Current availability depends on project scope and timeline. We typically book 
            2-4 weeks in advance for new projects. Reach out early to secure your spot.
          </p>
        </div>

        <div className="faq-item">
          <h3>Do you offer support after delivery?</h3>
          <p>
            Every project includes a 90-day warranty. We also offer ongoing support, 
            maintenance, and enhancement retainers for long-term partnerships.
          </p>
        </div>

        <div className="faq-item">
          <h3>Can you work with our existing team?</h3>
          <p>
            Absolutely! We will partner with your team, processes, 
            and tools. We can lead development or provide specific support.
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default ContactPage;
