import React from 'react';
import PageLayout from './PageLayout';
import { pageSEO } from '../services/seoService';
import './ProductsPage.css';

const ProductsPage: React.FC = () => {
  return (
    <PageLayout 
      className="products-page"
      seoTitle={pageSEO.products.title}
      seoDescription={pageSEO.products.description}
      seoKeywords={pageSEO.products.keywords}
      ogTitle={pageSEO.products.ogTitle}
      ogDescription={pageSEO.products.ogDescription}
    >
      <section className="hero-section">
        <h1>AI Products - Virtual Assistant & Audit Tools</h1>
        <h2>Our Products</h2>
        <p className="hero-intro">
          Ready-to-deploy AI-powered solutions designed to solve real business challenges. 
          Each product combines cutting-edge technology with practical usability.
        </p>
      </section>

      <div className="product-card featured">
        <div className="product-header">
          <h2>🤖 Arti AI-Powered Virtual Assistant</h2>
          <span className="product-badge">Most Popular</span>
        </div>
        <p className="product-tagline">
          Fully customizable online AI-powered Virtual Assistant that interacts with your 
          customers exactly as you need it.
        </p>
        
        <div className="product-details">
          <h3>Key Features</h3>
          <ul className="feature-list">
            <li>
              <strong>Custom Domain Knowledge:</strong> Train the assistant on your business 
              documentation, products, and services
            </li>
            <li>
              <strong>Brand Personality:</strong> Configure tone, language style, and response 
              patterns to match your brand
            </li>
            <li>
              <strong>Multi-Channel Support:</strong> Deploy on web, mobile, or integrate 
              with existing platforms
            </li>
            <li>
              <strong>Intelligent Context Management:</strong> Maintains conversation history 
              and understands complex queries
            </li>
            <li>
              <strong>Analytics & Insights:</strong> Track usage patterns, common questions, 
              and customer satisfaction
            </li>
            <li>
              <strong>European Data Protection:</strong> GDPR-compliant with data hosted 
              in EU servers
            </li>
          </ul>

          <h3>Perfect For</h3>
          <ul className="use-cases">
            <li>Customer support automation</li>
            <li>Product information and guidance</li>
            <li>Lead qualification and engagement</li>
            <li>FAQ handling and knowledge base access</li>
            <li>Appointment scheduling and routing</li>
          </ul>

          <h3>Technology Stack</h3>
          <p>
            Built with state-of-the-art LLM technology, React frontend, and scalable 
            cloud infrastructure. Supports both OpenAI models and custom implementations.
          </p>
        </div>
      </div>

      <div className="product-card">
        <div className="product-header">
          <h2>☕ Java Audit System</h2>
          <span className="product-badge partnership">Partnership with ExpertsinIT</span>
        </div>
        <p className="product-tagline">
          Java license auditing suite for mid-size and large IT environments. 
          Comprehensive compliance tracking and reporting.
        </p>
        
        <div className="product-details">
          <h3>Key Features</h3>
          <ul className="feature-list">
            <li>
              <strong>Automated Discovery:</strong> Scans your environment to identify all 
              Java installations and usage
            </li>
            <li>
              <strong>License Compliance:</strong> Tracks license assignments against actual 
              usage to ensure compliance
            </li>
            <li>
              <strong>Risk Assessment:</strong> Identifies potential compliance risks and 
              provides actionable recommendations
            </li>
            <li>
              <strong>Detailed Reporting:</strong> Generate audit-ready documentation with 
              complete usage history
            </li>
            <li>
              <strong>Cost Optimization:</strong> Identifies unused licenses and optimization 
              opportunities
            </li>
            <li>
              <strong>Continuous Monitoring:</strong> Real-time tracking of Java deployment 
              changes
            </li>
          </ul>

          <h3>Benefits</h3>
          <ul className="use-cases">
            <li>Avoid costly compliance violations and penalties</li>
            <li>Optimize license spending and reduce waste</li>
            <li>Maintain audit-ready documentation at all times</li>
            <li>Save hundreds of hours on manual audit processes</li>
            <li>Enterprise-grade security and data protection</li>
          </ul>

          <h3>Potential Savings</h3>
          <p className="savings-highlight">
            <strong>€100,000+</strong> potential cost savings per audit project through 
            optimization and risk prevention.
          </p>
        </div>
      </div>

      <div className="product-card">
        <div className="product-header">
          <h2>🌐 Network Audit System</h2>
          <span className="product-badge partnership">Partnership with ExpertsinIT</span>
        </div>
        <p className="product-tagline">
          Simplifies audits and technical documentation of mid-size and large-size computer 
          networks for enterprises.
        </p>
        
        <div className="product-details">
          <h3>Key Features</h3>
          <ul className="feature-list">
            <li>
              <strong>Automated Network Discovery:</strong> Maps your entire network infrastructure 
              automatically
            </li>
            <li>
              <strong>Documentation Generation:</strong> Creates comprehensive technical documentation 
              with network diagrams
            </li>
            <li>
              <strong>Asset Inventory:</strong> Maintains up-to-date inventory of all network 
              devices and configurations
            </li>
            <li>
              <strong>Change Tracking:</strong> Monitors and documents network changes over time
            </li>
            <li>
              <strong>Compliance Reporting:</strong> Generate reports for ISO, SOC2, and other 
              compliance frameworks
            </li>
            <li>
              <strong>Security Assessment:</strong> Identifies potential security vulnerabilities 
              and misconfigurations
            </li>
          </ul>

          <h3>Perfect For</h3>
          <ul className="use-cases">
            <li>IT infrastructure audits and compliance</li>
            <li>Network documentation and asset management</li>
            <li>Security assessments and vulnerability management</li>
            <li>Change management and configuration tracking</li>
            <li>Disaster recovery planning and documentation</li>
          </ul>

          <h3>Time Savings</h3>
          <p>
            Reduce manual documentation time from weeks to hours. Maintain always-current 
            network documentation without ongoing manual effort.
          </p>
        </div>
      </div>

      <section className="cta-section">
        <h2>Interested in Our Products?</h2>
        <p className="cta-link">
          <a href="#contact">Visit our Contact page</a> and get in touch. Learn how our solutions can transform your business operations.
        </p>
      </section>
    </PageLayout>
  );
};

export default ProductsPage;
