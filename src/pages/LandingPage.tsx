import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageLayout from './PageLayout';
import WidgetScript from '../components/WidgetScript';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  const { t } = useTranslation('landing');
  const location = useLocation();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Extract locale from path
  const getLocalePrefix = () => {
    const match = location.pathname.match(/^\/(en|pl)/);
    return match ? match[0] : '/en';
  };
  
  const localePrefix = getLocalePrefix();

  return (
    <PageLayout
      seoTitle={t('seo.title')}
      seoDescription={t('seo.description')}
      seoKeywords={t('seo.keywords')}
      ogTitle={t('seo.ogTitle')}
      ogDescription={t('seo.ogDescription')}
    >
      <main id="main-content" className="landing-page">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-headline">{t('hero.headline')}</h1>
            <p className="hero-subheadline">{t('hero.subheadline')}</p>
            <div className="hero-cta-buttons">
              <Link to={`${localePrefix}/contact`} className="hero-cta-primary">
                {t('hero.ctaPrimary')}
              </Link>
              <button 
                onClick={() => scrollToSection('process-section')} 
                className="hero-cta-secondary"
              >
                {t('hero.ctaSecondary')}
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
          <h2 className="section-title">{t('value.sectionTitle')}</h2>
          <div className="value-cards">
            <div className="value-card">
              <div className="value-icon">{t('value.card1.icon')}</div>
              <h3 className="value-card-title">{t('value.card1.title')}</h3>
              <p className="value-card-description">{t('value.card1.description')}</p>
            </div>
            <div className="value-card">
              <div className="value-icon">{t('value.card2.icon')}</div>
              <h3 className="value-card-title">{t('value.card2.title')}</h3>
              <p className="value-card-description">{t('value.card2.description')}</p>
            </div>
            <div className="value-card">
              <div className="value-icon">{t('value.card3.icon')}</div>
              <h3 className="value-card-title">{t('value.card3.title')}</h3>
              <p className="value-card-description">{t('value.card3.description')}</p>
            </div>
            <div className="value-card">
              <div className="value-icon">{t('value.card4.icon')}</div>
              <h3 className="value-card-title">{t('value.card4.title')}</h3>
              <p className="value-card-description">{t('value.card4.description')}</p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <h2 className="section-title">{t('services.sectionTitle')}</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">{t('services.service1.icon')}</div>
              <h3 className="service-title">{t('services.service1.title')}</h3>
              <p className="service-description">{t('services.service1.description')}</p>
              <p className="service-ideal-for">
                <strong>{t('services.service1.idealFor').split(':')[0]}:</strong> {t('services.service1.idealFor').split(':')[1]}
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">{t('services.service2.icon')}</div>
              <h3 className="service-title">{t('services.service2.title')}</h3>
              <p className="service-description">{t('services.service2.description')}</p>
              <p className="service-ideal-for">
                <strong>{t('services.service2.idealFor').split(':')[0]}:</strong> {t('services.service2.idealFor').split(':')[1]}
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">{t('services.service3.icon')}</div>
              <h3 className="service-title">{t('services.service3.title')}</h3>
              <p className="service-description">{t('services.service3.description')}</p>
              <p className="service-ideal-for">
                <strong>{t('services.service3.idealFor').split(':')[0]}:</strong> {t('services.service3.idealFor').split(':')[1]}
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">{t('services.service4.icon')}</div>
              <h3 className="service-title">{t('services.service4.title')}</h3>
              <p className="service-description">{t('services.service4.description')}</p>
              <p className="service-ideal-for">
                <strong>{t('services.service4.idealFor').split(':')[0]}:</strong> {t('services.service4.idealFor').split(':')[1]}
              </p>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="social-proof-section">
          <h2 className="section-title">{t('socialProof.sectionTitle')}</h2>
          <div className="case-studies">
            <div className="case-study-card">
              <div className="case-study-metric">{t('socialProof.case1.metric')}</div>
              <h3 className="case-study-title">{t('socialProof.case1.title')}</h3>
              <p className="case-study-description">{t('socialProof.case1.description')}</p>
              <p className="case-study-industry">{t('socialProof.case1.industry')}</p>
            </div>
            <div className="case-study-card">
              <div className="case-study-metric">{t('socialProof.case2.metric')}</div>
              <h3 className="case-study-title">{t('socialProof.case2.title')}</h3>
              <p className="case-study-description">{t('socialProof.case2.description')}</p>
              <p className="case-study-industry">{t('socialProof.case2.industry')}</p>
            </div>
          </div>

          <div className="testimonial">
            <div className="testimonial-avatar">
              <div className="avatar-placeholder">ST</div>
            </div>
            <blockquote className="testimonial-quote">{t('socialProof.testimonial.quote')}</blockquote>
            <p className="testimonial-author">{t('socialProof.testimonial.author')}</p>
          </div>
        </section>

        {/* About Section */}
        <section className="about-section">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">{t('about.sectionTitle')}</h2>
              <p className="about-paragraph">{t('about.paragraph1')}</p>
              <p className="about-paragraph">{t('about.paragraph2')}</p>
            </div>
            <div className="about-image">
              <img 
                src="/founder_photo.jpg" 
                alt="Krzysztof Kućmierz - Founder of Artificium Informatica" 
                className="founder-photo"
              />
              <p className="founder-caption">{t('about.founderCaption')}</p>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process-section" className="process-section">
          <h2 className="section-title">{t('process.sectionTitle')}</h2>
          <div className="process-timeline">
            <div className="timeline-step">
              <div className="step-number">{t('process.step1.number')}</div>
              <div className="step-icon">{t('process.step1.icon')}</div>
              <h3 className="step-title">{t('process.step1.title')}</h3>
              <p className="step-description">{t('process.step1.description')}</p>
            </div>
            <div className="timeline-connector"></div>
            <div className="timeline-step">
              <div className="step-number">{t('process.step2.number')}</div>
              <div className="step-icon">{t('process.step2.icon')}</div>
              <h3 className="step-title">{t('process.step2.title')}</h3>
              <p className="step-description">{t('process.step2.description')}</p>
            </div>
            <div className="timeline-connector"></div>
            <div className="timeline-step">
              <div className="step-number">{t('process.step3.number')}</div>
              <div className="step-icon">{t('process.step3.icon')}</div>
              <h3 className="step-title">{t('process.step3.title')}</h3>
              <p className="step-description">{t('process.step3.description')}</p>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="final-cta-section">
          <div className="final-cta-content">
            <h2 className="final-cta-title">{t('finalCta.title')}</h2>
            <p className="final-cta-description">{t('finalCta.description')}</p>
            <div className="final-cta-buttons">
              <Link to={`${localePrefix}/contact`} className="cta-button-large">
                {t('finalCta.buttonPrimary')}
              </Link>
              <a href="mailto:contact@artificiuminformatica.pl" className="cta-button-secondary">
                {t('finalCta.buttonSecondary')}
              </a>
            </div>
            <div className="final-cta-links">
              <p>
                {t('finalCta.linksText')}{' '}
                <Link to={`${localePrefix}/about`}>{t('finalCta.about')}</Link> |{' '}                
                <Link to={`${localePrefix}/products`}>{t('finalCta.products')}</Link> |{' '}
                <Link to={`${localePrefix}/services`}>{t('finalCta.services')}</Link> |{' '}
                <Link to={`${localePrefix}/pricing`}>{t('finalCta.pricing')}</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <WidgetScript />
    </PageLayout>
  );
};

export default LandingPage;
