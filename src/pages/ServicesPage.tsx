import React from 'react';
import PageLayout from './PageLayout';
import { pageSEO } from '../services/seoService';
import './ServicesPage.css';

const ServicesPage: React.FC = () => {
  return (
    <PageLayout 
      className="services-page"
      seoTitle={pageSEO.services.title}
      seoDescription={pageSEO.services.description}
      seoKeywords={pageSEO.services.keywords}
      ogTitle={pageSEO.services.ogTitle}
      ogDescription={pageSEO.services.ogDescription}
    >
      <section className="hero-section">
        <h1>AI Development Services - Custom Solutions & Consulting</h1>
        <h2>Our Services</h2>
        <p className="hero-intro">
          We offer comprehensive AI-driven software solutions tailored to your business needs. 
          From custom development to strategic consulting, we're your partner in digital transformation.
        </p>
      </section>

      <section className="service-category">
        <h2>AI Solutions & Custom Development</h2>
        
        <div className="service-card">
          <h3>Custom AI Applications</h3>
          <p>
            Build intelligent applications that leverage the power of artificial intelligence. 
            We create Virtual Assistants, automation workflows, and predictive analytics solutions 
            that transform how your business operates.
          </p>
          <ul className="service-features">
            <li>LLM-based Virtual Assistants customized to your domain</li>
            <li>Intelligent workflow automation and process optimization</li>
            <li>Predictive analytics and data-driven decision support</li>
            <li>OpenAI API integration and custom model implementations</li>
          </ul>
        </div>

        <div className="service-card">
          <h3>SaaS Applications</h3>
          <p>
            Scalable cloud solutions with integrated AI capabilities that grow with your business. 
            We build platforms that are secure, performant, and designed for the modern web.
          </p>
          <ul className="service-features">
            <li>Multi-tenant architecture with enterprise-grade security</li>
            <li>Built-in AI workflows and intelligent automation</li>
            <li>Scalable infrastructure on Google Cloud Platform</li>
            <li>Modern React-based user interfaces</li>
          </ul>
        </div>

        <div className="service-card">
          <h3>Enterprise Applications</h3>
          <p>
            Business-critical systems that handle complex requirements and scale with your organization. 
            From auditing platforms to compliance tools, we build software that delivers value.
          </p>
          <ul className="service-features">
            <li>Automated audit and compliance systems</li>
            <li>IT infrastructure documentation tools</li>
            <li>Risk detection and management platforms</li>
            <li>Legacy system modernization</li>
          </ul>
        </div>

        <div className="service-card">
          <h3>Data Analytics</h3>
          <p>
            Turn your data into actionable business insights. We build analytics solutions that 
            help you understand your operations, customers, and opportunities.
          </p>
          <ul className="service-features">
            <li>Business intelligence dashboards and reporting</li>
            <li>Predictive modeling and forecasting</li>
            <li>Data pipeline design and implementation</li>
            <li>Machine learning model deployments</li>
          </ul>
        </div>
      </section>

      <section className="service-category">
        <h2>Specialized Expertise Areas</h2>
        
        <div className="service-card">
          <h3>Cloud & Infrastructure</h3>
          <p>
            Leverage modern cloud technologies to build scalable, reliable, and cost-effective solutions.
          </p>
          <ul className="service-features">
            <li>Google Cloud Platform architecture and deployment</li>
            <li>Infrastructure as Code (IaC) automation</li>
            <li>Container orchestration and serverless solutions</li>
          </ul>
        </div>

        <div className="service-card">
          <h3>IT Auditing Solutions</h3>
          <p>
            Automated compliance and risk management systems that ensure your IT environment 
            meets regulatory requirements.
          </p>
          <ul className="service-features">
            <li>Automated audit documentation generation</li>
            <li>License compliance tracking and reporting</li>
            <li>Risk assessment and vulnerability management</li>
          </ul>
        </div>

        <div className="service-card">
          <h3>Full-Stack Development</h3>
          <p>
            Complete software solutions from frontend user experience to backend infrastructure.
          </p>
          <ul className="service-features">
            <li>Modern React and TypeScript frontends</li>
            <li>Scalable backend services and APIs</li>
            <li>Database design and optimization</li>
            <li>Testing, deployment, and DevOps practices</li>
          </ul>
        </div>
      </section>

      <section className="service-category">
        <h2>Partnership Models</h2>
        <p>We offer flexible engagement options to match your needs:</p>
        
        <div className="partnership-grid">
          <div className="partnership-card">
            <h3>Project-Based Development</h3>
            <p>
              Clear scope and timeline for specific initiatives. Perfect for well-defined projects 
              with fixed requirements.
            </p>
          </div>

          <div className="partnership-card">
            <h3>Ongoing Partnerships</h3>
            <p>
              Continuous innovation and support. Ideal for companies that need dedicated development 
              capacity and long-term collaboration.
            </p>
          </div>

          <div className="partnership-card">
            <h3>Consulting & Strategy</h3>
            <p>
              Plan your AI transformation with expert guidance. We help you identify opportunities 
              and design the roadmap to success.
            </p>
          </div>
          <div className="partnership-card">
            <h3>Co-Innovation Partnerships</h3>
            <p>
              We collaborate closely with your team to design, prototype, and scale AI-driven solutions that become part of your core products or processes.
            </p>
          </div>          
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p className="cta-link">
          <a href="/contact">Visit our Contact page</a> to see how we can help transform your business with AI-powered software solutions.
        </p>
      </section>
    </PageLayout>
  );
};

export default ServicesPage;
