import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from './PageLayout';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageLayout
      seoTitle="Artificium Informatica - AI Solutions for Growing Businesses"
      seoDescription="Custom AI chatbots, workflow automation, and data analytics for small and medium businesses. Transform your operations with intelligent, explainable AI."
      seoKeywords="AI chatbot, business automation, custom AI, SMB technology, intelligent assistants, workflow automation"
      ogTitle="Artificium Informatica - AI Solutions for Growing Businesses"
      ogDescription="We build intelligent chatbots and custom AI applications that automate repetitive tasks and unlock insights from your data."
    >
      <main id="main-content" className="landing-page">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-headline">AI-Powered Solutions for Growing Businesses</h1>
            <p className="hero-subheadline">
              We build intelligent chatbots and custom AI applications that automate repetitive tasks, 
              accelerate customer service, and unlock insights from your data — so you can focus on what matters most.
            </p>
            <div className="hero-cta-buttons">
              <Link to="/contact" className="hero-cta-primary">
                Book a Free Consultation →
              </Link>
              <button 
                onClick={() => scrollToSection('process-section')} 
                className="hero-cta-secondary"
              >
                See How It Works ↓
              </button>
            </div>
          </div>
          <div className="hero-background">
            <div className="gradient-orb orb-1"></div>
            <div className="gradient-orb orb-2"></div>
            <div className="gradient-orb orb-3"></div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section className="value-section">
          <h2 className="section-title">Why Choose Artificium Informatica</h2>
          <div className="value-cards">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3 className="value-card-title">Business-First AI</h3>
              <p className="value-card-description">
                We don't just build AI — we solve real business problems. Every solution is tailored to your workflows and goals.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚡</div>
              <h3 className="value-card-title">Rapid Implementation</h3>
              <p className="value-card-description">
                From prototype to production in weeks, not months. Start seeing results quickly with our agile approach.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔍</div>
              <h3 className="value-card-title">Trust & Experience</h3>
              <p className="value-card-description">
                Built on experience, trusted for results. Two decades of innovation you can rely on.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🛡️</div>
              <h3 className="value-card-title">Built for SMBs</h3>
              <p className="value-card-description">
                Enterprise-grade technology, small-business pricing. We specialize in solutions that scale with your growth.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <h2 className="section-title">What We Build for You</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">💬</div>
              <h3 className="service-title">Intelligent Chatbots & AI Assistants</h3>
              <p className="service-description">
                Custom conversational AI that handles customer inquiries, automates support, and guides users 24/7.
              </p>
              <p className="service-ideal-for">
                <strong>Ideal for:</strong> Customer service, sales qualification, internal helpdesks
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🤖</div>
              <h3 className="service-title">Workflow Automation</h3>
              <p className="service-description">
                AI-powered tools that eliminate repetitive tasks — from document processing to data entry and report generation.
              </p>
              <p className="service-ideal-for">
                <strong>Ideal for:</strong> Operations, HR, finance teams
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3 className="service-title">Data Analytics & Insights</h3>
              <p className="service-description">
                Transform raw data into actionable insights with custom dashboards, predictive models, and visualization tools.
              </p>
              <p className="service-ideal-for">
                <strong>Ideal for:</strong> Decision-makers, marketing, sales teams
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">☁️</div>
              <h3 className="service-title">Cloud Deployment & Scaling</h3>
              <p className="service-description">
                Secure, scalable cloud infrastructure using modern serverless architecture (AWS, Azure, Google Cloud).
              </p>
              <p className="service-ideal-for">
                <strong>Ideal for:</strong> Growing businesses needing reliable, cost-effective hosting
              </p>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="social-proof-section">
          <h2 className="section-title">Trusted by Forward-Thinking Businesses</h2>
          <div className="case-studies">
            <div className="case-study-card">
              <div className="case-study-metric">30%</div>
              <h3 className="case-study-title">Improved interaction with customer online</h3>
              <p className="case-study-description">
                With Arti chatbot, a website visitors gets interactive and high quality information. 30% time reduction to find information online, increased visitor engagement.
              </p>
              <p className="case-study-industry">Industry: Services</p>
            </div>
            <div className="case-study-card">
              <div className="case-study-metric">5 days → 60min</div>
              <h3 className="case-study-title">Automated documentation for audit purposes</h3>
              <p className="case-study-description">
                A large IT departament instantly creates up to date hardcopy documentation required for IT audit purposes, saving +100 hours per year.
              </p>
              <p className="case-study-industry">Industry: Manufacturing</p>
            </div>
          </div>

          <div className="testimonial">
            <div className="testimonial-avatar">
              <div className="avatar-placeholder">ST</div>
            </div>
            <blockquote className="testimonial-quote">
              "Excellent understanding of my needs as a client, an agile approach, quick response to changes, and an exceptionally open mind..."
            </blockquote>
            <p className="testimonial-author">— Stanisław, CIO</p>
          </div>

          {/* <div className="partner-badges">
            <div className="badge-item">
              <div className="badge-placeholder">Google Cloud</div>
            </div>
            <div className="badge-item">
              <div className="badge-placeholder">ExpertsinIT</div>
            </div>
          </div> */}
        </section>

        {/* About Section */}
        <section className="about-section">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About Artificium Informatica</h2>
              <p className="about-paragraph">
                We're an AI-first software development company specializing in practical, business-focused solutions for small and medium enterprises.
              </p>
              <p className="about-paragraph">
                Founded with a mission to make advanced AI accessible to growing businesses, we combine deep technical expertise with a genuine understanding of real-world operations. No buzzwords, no over-engineering — just intelligent tools that work.
              </p>
            </div>
            <div className="about-image">
              <img 
                src="/founder_photo.jpg" 
                alt="Krzysztof Kućmierz - Founder of Artificium Informatica" 
                className="founder-photo"
              />
              <p className="founder-caption">Krzysztof Kućmierz - Founder</p>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process-section" className="process-section">
          <h2 className="section-title">How We Work Together</h2>
          <div className="process-timeline">
            <div className="timeline-step">
              <div className="step-number">1</div>
              <div className="step-icon">🔍</div>
              <h3 className="step-title">Discovery & Consultation</h3>
              <p className="step-description">
                We start with a deep-dive conversation to understand your business, challenges, and goals. No sales pitch — just listening.
              </p>
            </div>
            <div className="timeline-connector"></div>
            <div className="timeline-step">
              <div className="step-number">2</div>
              <div className="step-icon">🎨</div>
              <h3 className="step-title">Prototype & Design</h3>
              <p className="step-description">
                Rapid prototyping of your solution. You'll see a working demo and provide feedback before we build the full system.
              </p>
            </div>
            <div className="timeline-connector"></div>
            <div className="timeline-step">
              <div className="step-number">3</div>
              <div className="step-icon">🚀</div>
              <h3 className="step-title">Build & Deploy</h3>
              <p className="step-description">
                Agile development with regular check-ins. We launch your solution to production with full testing and documentation.
              </p>
            </div>
            {/* <div className="timeline-connector"></div>
            <div className="timeline-step">
              <div className="step-number">4</div>
              <div className="step-icon">🛠️</div>
              <h3 className="step-title">Support & Evolution</h3>
              <p className="step-duration">Ongoing</p>
              <p className="step-description">
                Post-launch support, monitoring, and continuous improvements. Your AI grows as your business grows.
              </p>
            </div> */}
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="final-cta-section">
          <div className="final-cta-content">
            <h2 className="final-cta-title">Ready to Get Started?</h2>
            <p className="final-cta-description">
              Let's discuss how AI can transform your business operations. Book a free online consultation — no commitment, just honest advice.
            </p>
            <div className="final-cta-buttons">
              <Link to="/contact" className="cta-button-large">
                Schedule Free Consultation →
              </Link>
              <a href="mailto:contact@artificiuminformatica.pl" className="cta-button-secondary">
                Email Us
              </a>
            </div>
            <div className="final-cta-links">
              <p>Or explore our <Link to="/products">Products</Link> | <Link to="/services">Services</Link> | <Link to="/pricing">Pricing</Link> | <Link to="/contact">Contact</Link> pages</p>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
};

export default LandingPage;
