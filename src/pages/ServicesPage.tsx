import React from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from './PageLayout';
import WidgetScript from '../components/WidgetScript';
import './ServicesPage.css';

const ServicesPage: React.FC = () => {
  const { t, i18n } = useTranslation('services');
  const locale = i18n.language;

  return (
    <PageLayout
      className="services-page"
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

      <section className="service-category">
        <h2>{t('aiSolutions.title')}</h2>

        <div className="service-card">
          <h3>{t('aiSolutions.customAI.title')}</h3>
          <p>
            {t('aiSolutions.customAI.description')}
          </p>
          <ul className="service-features">
            {(t('aiSolutions.customAI.features', { returnObjects: true }) as string[]).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="service-card">
          <h3>{t('aiSolutions.saas.title')}</h3>
          <p>
            {t('aiSolutions.saas.description')}
          </p>
          <ul className="service-features">
            {(t('aiSolutions.saas.features', { returnObjects: true }) as string[]).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="service-card">
          <h3>{t('aiSolutions.enterprise.title')}</h3>
          <p>
            {t('aiSolutions.enterprise.description')}
          </p>
          <ul className="service-features">
            {(t('aiSolutions.enterprise.features', { returnObjects: true }) as string[]).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="service-card">
          <h3>{t('aiSolutions.dataAnalytics.title')}</h3>
          <p>
            {t('aiSolutions.dataAnalytics.description')}
          </p>
          <ul className="service-features">
            {(t('aiSolutions.dataAnalytics.features', { returnObjects: true }) as string[]).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="service-category">
        <h2>{t('expertise.title')}</h2>

        <div className="service-card">
          <h3>{t('expertise.cloud.title')}</h3>
          <p>
            {t('expertise.cloud.description')}
          </p>
          <ul className="service-features">
            {(t('expertise.cloud.features', { returnObjects: true }) as string[]).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="service-card">
          <h3>{t('expertise.itAuditing.title')}</h3>
          <p>
            {t('expertise.itAuditing.description')}
          </p>
          <ul className="service-features">
            {(t('expertise.itAuditing.features', { returnObjects: true }) as string[]).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="service-card">
          <h3>{t('expertise.fullStack.title')}</h3>
          <p>
            {t('expertise.fullStack.description')}
          </p>
          <ul className="service-features">
            {(t('expertise.fullStack.features', { returnObjects: true }) as string[]).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="service-category">
        <h2>{t('partnership.title')}</h2>
        <p>{t('partnership.description')}</p>

        <div className="partnership-grid">
          <div className="partnership-card">
            <h3>{t('partnership.projectBased.title')}</h3>
            <p>
              {t('partnership.projectBased.description')}
            </p>
          </div>

          <div className="partnership-card">
            <h3>{t('partnership.ongoing.title')}</h3>
            <p>
              {t('partnership.ongoing.description')}
            </p>
          </div>

          <div className="partnership-card">
            <h3>{t('partnership.consulting.title')}</h3>
            <p>
              {t('partnership.consulting.description')}
            </p>
          </div>
          <div className="partnership-card">
            <h3>{t('partnership.coInnovation.title')}</h3>
            <p>
              {t('partnership.coInnovation.description')}
            </p>
          </div>
        </div>
      </section>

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

export default ServicesPage;
