import React from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from './PageLayout';
import './PricingPage.css';

const PricingPage: React.FC = () => {
  const { t } = useTranslation('pricing');
  
  return (
    <PageLayout 
      className="pricing-page"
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

      <section className="consultation-section">
        <h2>{t('consultation.title')}</h2>
        <p className="section-description">
          {t('consultation.description')}
        </p>

        <div className="pricing-grid">
          <div className="pricing-card free">
            <div className="card-header">
              <h3>{t('consultation.free.title')}</h3>
              <div className="price">{t('consultation.free.price')}</div>
            </div>
            <ul className="feature-list">
              {(t('consultation.free.features', { returnObjects: true }) as string[]).map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <p className="card-note">{t('consultation.free.note')}</p>
          </div>

          <div className="pricing-card">
            <div className="card-header">
              <h3>{t('consultation.technical.title')}</h3>
              <div className="price">{t('consultation.technical.price')}</div>
            </div>
            <ul className="feature-list">
              {(t('consultation.technical.features', { returnObjects: true }) as string[]).map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <p className="card-note">{t('consultation.technical.note')}</p>
          </div>

          <div className="pricing-card">
            <div className="card-header">
              <h3>{t('consultation.solution.title')}</h3>
              <div className="price">{t('consultation.solution.price')}</div>
            </div>
            <ul className="feature-list">
              {(t('consultation.solution.features', { returnObjects: true }) as string[]).map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <p className="card-note">{t('consultation.solution.note')}</p>
          </div>

          <div className="pricing-card">
            <div className="card-header">
              <h3>{t('consultation.poc.title')}</h3>
              <div className="price">{t('consultation.poc.price')}</div>
            </div>
            <ul className="feature-list">
              {(t('consultation.poc.features', { returnObjects: true }) as string[]).map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <p className="card-note">{t('consultation.poc.note')}</p>
          </div>
        </div>
      </section>

      <section className="development-section">
        <h2>{t('development.title')}</h2>
        <p className="section-description">
          {t('development.description')}
        </p>

        <div className="model-cards">
          <div className="model-card">
            <div className="model-icon">{t('development.fixedPrice.icon')}</div>
            <h3>{t('development.fixedPrice.title')}</h3>
            <p className="model-description">
              {t('development.fixedPrice.description')}
            </p>
            <div className="model-benefits">
              <h4>{t('development.fixedPrice.benefitsTitle')}</h4>
              <ul>
                {(t('development.fixedPrice.benefits', { returnObjects: true }) as string[]).map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </div>
            <div className="model-best-for">
              <h4>{t('development.fixedPrice.bestForTitle')}</h4>
              <p>
                {t('development.fixedPrice.bestFor')}
              </p>
            </div>
          </div>

          <div className="model-card">
            <div className="model-icon">{t('development.timeAndMaterials.icon')}</div>
            <h3>{t('development.timeAndMaterials.title')}</h3>
            <p className="model-description">
              {t('development.timeAndMaterials.description')}
            </p>
            <div className="model-benefits">
              <h4>{t('development.timeAndMaterials.benefitsTitle')}</h4>
              <ul>
                {(t('development.timeAndMaterials.benefits', { returnObjects: true }) as string[]).map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </div>
            <div className="model-best-for">
              <h4>{t('development.timeAndMaterials.bestForTitle')}</h4>
              <p>
                {t('development.timeAndMaterials.bestFor')}
              </p>
            </div>
          </div>

          <div className="model-card featured">
            <div className="model-badge">{t('development.retainer.badge')}</div>
            <div className="model-icon">{t('development.retainer.icon')}</div>
            <h3>{t('development.retainer.title')}</h3>
            <p className="model-description">
              {t('development.retainer.description')}
            </p>
            <div className="model-benefits">
              <h4>{t('development.retainer.benefitsTitle')}</h4>
              <ul>
                {(t('development.retainer.benefits', { returnObjects: true }) as string[]).map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </div>
            <div className="model-best-for">
              <h4>{t('development.retainer.bestForTitle')}</h4>
              <p>
                {t('development.retainer.bestFor')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="warranty-section">
        <h2>{t('warranty.title')}</h2>
        <div className="included-grid">
          <div className="included-item">
            <div className="included-icon">{t('warranty.item1.icon')}</div>
            <h3>{t('warranty.item1.title')}</h3>
            <p>{t('warranty.item1.description')}</p>
          </div>
          <div className="included-item">
            <div className="included-icon">{t('warranty.item2.icon')}</div>
            <h3>{t('warranty.item2.title')}</h3>
            <p>{t('warranty.item2.description')}</p>
          </div>
          <div className="included-item">
            <div className="included-icon">{t('warranty.item3.icon')}</div>
            <h3>{t('warranty.item3.title')}</h3>
            <p>{t('warranty.item3.description')}</p>
          </div>
          <div className="included-item">
            <div className="included-icon">{t('warranty.item4.icon')}</div>
            <h3>{t('warranty.item4.title')}</h3>
            <p>{t('warranty.item4.description')}</p>
          </div>
          <div className="included-item">
            <div className="included-icon">{t('warranty.item5.icon')}</div>
            <h3>{t('warranty.item5.title')}</h3>
            <p>{t('warranty.item5.description')}</p>
          </div>
          <div className="included-item">
            <div className="included-icon">{t('warranty.item6.icon')}</div>
            <h3>{t('warranty.item6.title')}</h3>
            <p>{t('warranty.item6.description')}</p>
          </div>
        </div>
      </section>

      <section className="value-section">
        <h2>{t('value.title')}</h2>
        <div className="value-grid">
          <div className="value-card">
            <h3>{t('value.item1.title')}</h3>
            <p>
              {t('value.item1.description')}
            </p>
          </div>
          <div className="value-card">
            <h3>{t('value.item2.title')}</h3>
            <p>
              {t('value.item2.description')}
            </p>
          </div>
          <div className="value-card">
            <h3>{t('value.item3.title')}</h3>
            <p>
              {t('value.item3.description')}
            </p>
          </div>
          <div className="value-card">
            <h3>{t('value.item4.title')}</h3>
            <p>
              {t('value.item4.description')}
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>{t('cta.title')}</h2>
        <p>
          {t('cta.paragraph1')}
        </p>
        <p className="cta-details">
          {t('cta.paragraph2')}
        </p>
      </section>
    </PageLayout>
  );
};

export default PricingPage;
