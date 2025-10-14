import React from 'react';
import PageLayout from './PageLayout';
import { pageSEO } from '../services/seoService';
import './PricingPage.css';

const PricingPage: React.FC = () => {
  return (
    <PageLayout 
      className="pricing-page"
      seoTitle={pageSEO.pricing.title}
      seoDescription={pageSEO.pricing.description}
      seoKeywords={pageSEO.pricing.keywords}
      ogTitle={pageSEO.pricing.ogTitle}
      ogDescription={pageSEO.pricing.ogDescription}
    >
      <section className="hero-section">
        <h1>Transparent Pricing - AI Development Costs</h1>
        <h2>Transparent Pricing</h2>
        <p className="hero-intro">
          Transparent pricing and flexible engagement models designed to fit your needs. 
          Every project includes comprehensive testing, documentation, and 90-day warranty.
        </p>
      </section>

      <section className="consultation-section">
        <h2>Discovery & Planning</h2>
        <p className="section-description">
          We start every engagement by understanding your unique challenges and objectives. 
          This ensures we deliver solutions that truly address your needs.
        </p>

        <div className="pricing-grid">
          <div className="pricing-card free">
            <div className="card-header">
              <h3>Free Initial Consultation</h3>
              <div className="price">Free</div>
            </div>
            <ul className="feature-list">
              <li>1-hour strategy session</li>
              <li>Understand your challenges</li>
              <li>Explore potential solutions</li>
              <li>High-level recommendations</li>
              <li>No obligation</li>
            </ul>
            <p className="card-note">Perfect for exploring possibilities</p>
          </div>

          <div className="pricing-card">
            <div className="card-header">
              <h3>Technical Assessment</h3>
              <div className="price">Custom Quote</div>
            </div>
            <ul className="feature-list">
              <li>Comprehensive system evaluation</li>
              <li>Current state analysis</li>
              <li>Technical requirements gathering</li>
              <li>Risk and constraint identification</li>
              <li>Feasibility assessment</li>
            </ul>
            <p className="card-note">Deep dive into your technical landscape</p>
          </div>

          <div className="pricing-card">
            <div className="card-header">
              <h3>Solution Design</h3>
              <div className="price">Custom Quote</div>
            </div>
            <ul className="feature-list">
              <li>Detailed project scoping</li>
              <li>Architecture planning</li>
              <li>Technology stack recommendations</li>
              <li>Timeline and milestone definition</li>
              <li>Resource and cost estimation</li>
            </ul>
            <p className="card-note">Complete roadmap for your project</p>
          </div>

          <div className="pricing-card">
            <div className="card-header">
              <h3>Proof of Concept</h3>
              <div className="price">Custom Quote</div>
            </div>
            <ul className="feature-list">
              <li>Risk-free validation</li>
              <li>Working prototype</li>
              <li>Core functionality demonstration</li>
              <li>Performance benchmarking</li>
              <li>Before full commitment</li>
            </ul>
            <p className="card-note">See our approach in action</p>
          </div>
        </div>
      </section>

      <section className="development-section">
        <h2>Development Pricing Models</h2>
        <p className="section-description">
          Choose the engagement model that best fits your project requirements and organizational preferences.
        </p>

        <div className="model-cards">
          <div className="model-card">
            <div className="model-icon">📋</div>
            <h3>Fixed-Price Projects</h3>
            <p className="model-description">
              Clear scope and deliverables with guaranteed outcomes. Perfect for well-defined 
              projects with stable requirements.
            </p>
            <div className="model-benefits">
              <h4>Benefits:</h4>
              <ul>
                <li>Predictable budget and timeline</li>
                <li>Clearly defined deliverables</li>
                <li>Single contract and invoicing</li>
                <li>Comprehensive warranty included</li>
              </ul>
            </div>
            <div className="model-best-for">
              <h4>Best For:</h4>
              <p>
                Specific feature development, system migrations, compliance projects, 
                product implementations
              </p>
            </div>
          </div>

          <div className="model-card">
            <div className="model-icon">🔄</div>
            <h3>Time & Materials</h3>
            <p className="model-description">
              Flexible approach for evolving requirements and exploratory projects. 
              Pay only for the work performed.
            </p>
            <div className="model-benefits">
              <h4>Benefits:</h4>
              <ul>
                <li>Adapt to changing requirements</li>
                <li>Continuous feedback and iteration</li>
                <li>Transparent billing</li>
                <li>Scale resources up or down</li>
              </ul>
            </div>
            <div className="model-best-for">
              <h4>Best For:</h4>
              <p>
                R&D projects, AI experimentation, continuous improvement, 
                evolving requirements
              </p>
            </div>
          </div>

          <div className="model-card featured">
            <div className="model-badge">Most Flexible</div>
            <div className="model-icon">🤝</div>
            <h3>Retainer Agreements</h3>
            <p className="model-description">
              Ongoing partnerships with dedicated development capacity. Long-term collaboration 
              for continuous innovation.
            </p>
            <div className="model-benefits">
              <h4>Benefits:</h4>
              <ul>
                <li>Dedicated team capacity</li>
                <li>Priority support and response</li>
                <li>Discounted hourly rates</li>
                <li>Strategic planning included</li>
                <li>Flexible monthly hours</li>
              </ul>
            </div>
            <div className="model-best-for">
              <h4>Best For:</h4>
              <p>
                SaaS Applications, ongoing feature development, technical partnerships, 
                maintenance and support
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="warranty-section">
        <h2>What's Included</h2>
        <div className="included-grid">
          <div className="included-item">
            <div className="included-icon">✅</div>
            <h3>Comprehensive Testing</h3>
            <p>Unit tests, integration tests, and user acceptance testing</p>
          </div>
          <div className="included-item">
            <div className="included-icon">📚</div>
            <h3>Complete Documentation</h3>
            <p>Technical docs, user guides, and API documentation</p>
          </div>
          <div className="included-item">
            <div className="included-icon">🛡️</div>
            <h3>90-Day Warranty</h3>
            <p>Bug fixes and issue resolution at no additional cost</p>
          </div>
          <div className="included-item">
            <div className="included-icon">🚀</div>
            <h3>Deployment Support</h3>
            <p>Production deployment and initial monitoring</p>
          </div>
          <div className="included-item">
            <div className="included-icon">🎓</div>
            <h3>Knowledge Transfer</h3>
            <p>Team training and handover documentation</p>
          </div>
          <div className="included-item">
            <div className="included-icon">🔒</div>
            <h3>Security Review</h3>
            <p>Code security audit and vulnerability assessment</p>
          </div>
        </div>
      </section>

      <section className="value-section">
        <h2>Why Our Pricing is Competitive</h2>
        <div className="value-grid">
          <div className="value-card">
            <h3>🇪🇺 European Quality, Polish Pricing</h3>
            <p>
              Enterprise-grade quality with competitive Central European pricing. 
              Get 30-40% cost savings compared to Western European rates.
            </p>
          </div>
          <div className="value-card">
            <h3>🤖 AI-Accelerated Development</h3>
            <p>
              We use AI tools to accelerate development, reducing time-to-market 
              by 30-40% while maintaining quality standards.
            </p>
          </div>
          <div className="value-card">
            <h3>🎯 No Hidden Costs</h3>
            <p>
              Transparent pricing with clear deliverables. What you see is what 
              you pay – honest timelines and realistic expectations.
            </p>
          </div>
          <div className="value-card">
            <h3>💡 Strategic Value</h3>
            <p>
              Not just coding – we provide strategic guidance, architecture 
              planning, and long-term technical partnership.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Discuss Your Project?</h2>
        <p>
          Schedule your free consultation to get a custom quote tailored to your specific needs.
        </p>
        <p className="cta-details">
          We'll provide a detailed proposal with timeline, deliverables, and transparent pricing 
          within 48 hours of our initial discussion.
        </p>
      </section>
    </PageLayout>
  );
};

export default PricingPage;
