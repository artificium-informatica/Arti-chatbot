import React from 'react';
import PageLayout from './PageLayout';
import { pageSEO } from '../services/seoService';
import './AboutPage.css';

const AboutPage: React.FC = () => {
  return (
    <PageLayout 
      className="about-page"
      seoTitle={pageSEO.about.title}
      seoDescription={pageSEO.about.description}
      seoKeywords={pageSEO.about.keywords}
      ogTitle={pageSEO.about.ogTitle}
      ogDescription={pageSEO.about.ogDescription}
    >
      <section className="hero-section">
        <h1>About Artificium Informatica - AI Solutions Experts</h1>
        <h2>Who We Are</h2>
        <p className="hero-intro">
          Artificium Informatica is a modern Polish software company that specializes in{' '}
          <strong>custom AI applications</strong> and tailored software solutions. Founded in 2024 by 
          industry veteran Krzysztof Kućmierz, we're not just another software company – we're your 
          AI-first development partner that understands both cutting-edge technology and real business needs.
        </p>
        <p className="hero-intro">
          We help small and medium-sized companies turn technology into a real competitive advantage — 
          making everyday operations faster, smarter, and more efficient.
        </p>
      </section>

      <section className="about-section">
        <p className="mission">
          <strong>Our mission:</strong> Empowering companies with smart, AI-driven software solutions 
          that solve challenges and deliver real value.
        </p>
      </section>

      <section className="about-section">
        <h2>What Makes Us Different</h2>
        
        <div className="feature-block">
          <h3>🤖 AI-First Approach</h3>
          <p>
            We don't just add AI as an afterthought – we architect solutions with artificial intelligence 
            at their core. Our expertise includes:
          </p>
          <ul>
            <li><strong>LLM-based automated workflows</strong> that streamline operations</li>
            <li><strong>Data analysis and predictive analytics</strong> for better decision-making</li>
            <li><strong>OpenAI API integration</strong> and custom model implementations</li>
            <li><strong>Custom AI-powered Virtual Assistants</strong> that understand your business context</li>
            <li><strong>Machine Learning & Deep Learning</strong> (Google Certified ML Engineer)</li>
          </ul>
        </div>

        <div className="feature-block">
          <h3>🎯 Business-Focused Innovation</h3>
          <p>Every AI solution we build is designed to solve real business problems:</p>
          <ul>
            <li><strong>Automated audit documentation</strong> that exceeds compliance standards</li>
            <li><strong>Intelligent risk detection</strong> in IT environments</li>
            <li><strong>Scalable SaaS Applications</strong> with built-in AI workflows</li>
            <li><strong>Custom software that learns</strong> and adapts to your business needs</li>
          </ul>
        </div>
      </section>

      <section className="about-section">
        <h2>Why Customers Choose Us</h2>
        
        <div className="feature-block">
          <h3>Unique Value Propositions</h3>
          <ul>
            <li><strong>Intel-Grade Quality:</strong> 20+ years of enterprise-level development standards and proven methodologies</li>
            <li><strong>AI-First Architecture:</strong> Not retrofitting AI, but building with artificial intelligence at the core</li>
            <li><strong>Rapid Delivery:</strong> AI-assisted development accelerates time-to-market by 30-40%</li>
            <li><strong>Complete Security:</strong> If required solutions operate within client environments with zero data exposure</li>
            <li><strong>Polish Advantage:</strong> European data protection standards, competitive pricing, and cultural alignment</li>
            <li><strong>Google Certified Expertise:</strong> Official ML Engineer certification ensures cutting-edge AI implementation</li>
          </ul>
        </div>

        <div className="feature-block">
          <h3>Competitive Differentiators</h3>
          <ul>
            <li><strong>Enterprise Heritage:</strong> Fortune 500 experience with startup agility</li>
            <li><strong>Open Source Leadership:</strong> Active community contributor with 14+ public projects</li>
            <li><strong>Strategic Partnerships:</strong> Extended capabilities through EXPinIT and technology alliances</li>
            <li><strong>Transparent Pricing:</strong> No hidden costs, clear deliverables, honest timelines</li>
          </ul>
        </div>
      </section>

      <section className="about-section stats-section">
        <h2>Our Track Record in Numbers</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Years of Combined Enterprise Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">On-time Delivery Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">€100K+</div>
            <div className="stat-label">Potential Cost Savings per Audit Project</div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>Industries We Serve</h2>
        
        <div className="feature-block">
          <h3>Information Technology</h3>
          <p>
            Advanced software solutions, automation tools, and AI-powered systems for IT companies 
            looking to innovate and streamline operations.
          </p>
        </div>

        <div className="feature-block">
          <h3>Publishing & Media</h3>
          <p>
            Content management systems, automated workflows, and AI-powered tools that transform 
            how content is created, managed, and distributed.
          </p>
        </div>

        <div className="feature-block">
          <h3>Insurance & Pharmaceutical</h3>
          <p>
            Automated audit solutions for IT environments that efficiently ensure compliance and 
            enhance risk management.
          </p>
        </div>

        <p className="ready-expand">
          <strong>Ready to expand:</strong> We're always excited to bring our AI expertise to new 
          industries and unique challenges.
        </p>
      </section>
    </PageLayout>
  );
};

export default AboutPage;
