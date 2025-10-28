import React from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from './PageLayout';
import WidgetScript from '../components/WidgetScript';
import './ProductsPage.css';
// import CTAButton from '../components/CTAButton';

interface Feature {
  label: string;
  description: string;
}

const ProductsPage: React.FC = () => {
  const { t, i18n } = useTranslation('products');
  const locale = i18n.language;

  return (
    <PageLayout
      className="products-page"
      seoTitle={t('seo.title')}
      seoDescription={t('seo.description')}
      seoKeywords={t('seo.keywords')}
      ogTitle={t('seo.ogTitle')}
      ogDescription={t('seo.ogDescription')}
    >
      <section className="hero-section">
        <h1>{t('hero.title')}</h1>
        <h2>{t('hero.subtitle')}</h2>
        <p className="hero-intro">
          {t('hero.intro')}
        </p>
      </section>

      <div className="product-card featured">
        <div className="product-header">
          <h2>{t('arti.title')}</h2>
          <span className="product-badge">{t('arti.badge')}</span>
        </div>
        <p className="product-tagline">
          {t('arti.tagline')}
        </p>
        {/* <p className="center-button">
          <CTAButton/>
        </p> */}
        <div className="product-details">
          <h3>{t('arti.featuresTitle')}</h3>
          <ul className="feature-list">
            {(t('arti.features', { returnObjects: true }) as Feature[]).map((feature, idx) => (
              <li key={idx}>
                <strong>{feature.label}</strong> {feature.description}
              </li>
            ))}
          </ul>

          <h3>{t('arti.perfectForTitle')}</h3>
          <ul className="use-cases">
            {(t('arti.perfectFor', { returnObjects: true }) as string[]).map((useCase, idx) => (
              <li key={idx}>{useCase}</li>
            ))}
          </ul>

          <h3>{t('arti.techTitle')}</h3>
          <p>
            {t('arti.tech')}
          </p>
        </div>
      </div>

      <div className="product-card">
        <div className="product-header">
          <h2>{t('javaAudit.title')}</h2>
          <span className="product-badge partnership">{t('javaAudit.badge')}</span>
        </div>
        <p className="product-tagline">
          {t('javaAudit.tagline')}
        </p>

        <div className="product-details">
          <h3>{t('javaAudit.featuresTitle')}</h3>
          <ul className="feature-list">
            {(t('javaAudit.features', { returnObjects: true }) as Feature[]).map((feature, idx) => (
              <li key={idx}>
                <strong>{feature.label}</strong> {feature.description}
              </li>
            ))}
          </ul>

          <h3>{t('javaAudit.benefitsTitle')}</h3>
          <ul className="use-cases">
            {(t('javaAudit.benefits', { returnObjects: true }) as string[]).map((benefit, idx) => (
              <li key={idx}>{benefit}</li>
            ))}
          </ul>

          <h3>{t('javaAudit.savingsTitle')}</h3>
          <p className="savings-highlight">
            <strong>{t('javaAudit.savings')}</strong>
          </p>
        </div>
      </div>

      <div className="product-card">
        <div className="product-header">
          <h2>{t('networkAudit.title')}</h2>
          <span className="product-badge partnership">{t('networkAudit.badge')}</span>
        </div>
        <p className="product-tagline">
          {t('networkAudit.tagline')}
        </p>

        <div className="product-details">
          <h3>{t('networkAudit.featuresTitle')}</h3>
          <ul className="feature-list">
            {(t('networkAudit.features', { returnObjects: true }) as Feature[]).map((feature, idx) => (
              <li key={idx}>
                <strong>{feature.label}</strong> {feature.description}
              </li>
            ))}
          </ul>

          <h3>{t('networkAudit.perfectForTitle')}</h3>
          <ul className="use-cases">
            {(t('networkAudit.perfectFor', { returnObjects: true }) as string[]).map((useCase, idx) => (
              <li key={idx}>{useCase}</li>
            ))}
          </ul>

          <h3>{t('networkAudit.timeSavingsTitle')}</h3>
          <p>
            {t('networkAudit.timeSavings')}
          </p>
        </div>
      </div>

      <section className="cta-section">
        <h2>{t('cta.title')}</h2>
        <p className="cta-link">
          <a href={`/${locale}/contact`}>{t('cta.link')}</a> {t('cta.text')}
        </p>
      </section>
      <WidgetScript />
    </PageLayout>
  );
};

export default ProductsPage;
