import React from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from './PageLayout';
import WidgetScript from '../components/WidgetScript';
import './AboutPage.css';

const AboutPage: React.FC = () => {
  const { t, i18n } = useTranslation('about');
  const locale = i18n.language;

  return (
    <PageLayout
      className="about-page"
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
          {t('intro.paragraph1Part1')}{' '}
          <strong>{t('intro.paragraph1Part2')}</strong> {t('intro.paragraph1Part3')}
        </p>
        <p className="hero-intro">
          {t('intro.paragraph2')}
        </p>
      </section>

      <section className="about-section">
        <p className="mission">
          <strong>{t('mission.label')}</strong> {t('mission.text')}
        </p>
      </section>

      <section className="about-section">
        <h2>{t('different.title')}</h2>

        <div className="feature-block">
          <h3>{t('different.aiFirst.title')}</h3>
          <p>
            {t('different.aiFirst.intro')}
          </p>
          <ul>
            <li><strong>{t('different.aiFirst.item1')}</strong> {t('different.aiFirst.item1Detail')}</li>
            <li><strong>{t('different.aiFirst.item2')}</strong> {t('different.aiFirst.item2Detail')}</li>
            <li><strong>{t('different.aiFirst.item3')}</strong> {t('different.aiFirst.item3Detail')}</li>
            <li><strong>{t('different.aiFirst.item4')}</strong> {t('different.aiFirst.item4Detail')}</li>
          </ul>
        </div>

        <div className="feature-block">
          <h3>{t('different.businessFocused.title')}</h3>
          <p>{t('different.businessFocused.intro')}</p>
          <ul>
            <li><strong>{t('different.businessFocused.item1')}</strong> {t('different.businessFocused.item1Detail')}</li>
            <li><strong>{t('different.businessFocused.item2')}</strong> {t('different.businessFocused.item2Detail')}</li>
            <li><strong>{t('different.businessFocused.item3')}</strong> {t('different.businessFocused.item3Detail')}</li>
            <li><strong>{t('different.businessFocused.item4')}</strong> {t('different.businessFocused.item4Detail')}</li>
          </ul>
        </div>
      </section>

      <section className="about-section">
        <h2>{t('whyChoose.title')}</h2>

        <div className="feature-block">
          <h3>{t('whyChoose.uniqueValue.title')}</h3>
          <ul>
            <li><strong>{t('whyChoose.uniqueValue.item1Label')}</strong> {t('whyChoose.uniqueValue.item1')}</li>
            <li><strong>{t('whyChoose.uniqueValue.item2Label')}</strong> {t('whyChoose.uniqueValue.item2')}</li>
            <li><strong>{t('whyChoose.uniqueValue.item3Label')}</strong> {t('whyChoose.uniqueValue.item3')}</li>
            <li><strong>{t('whyChoose.uniqueValue.item4Label')}</strong> {t('whyChoose.uniqueValue.item4')}</li>
            <li>
              <strong>{t('whyChoose.uniqueValue.item5Label')}</strong> {t('whyChoose.uniqueValue.item5')}
              <div className="certificate-image-container">
                <img 
                  src={t('whyChoose.uniqueValue.item5Image')} 
                  alt={t('whyChoose.uniqueValue.item5ImageAlt')}
                  className="certificate-image"
                  width="240"
                  height="240"
                />
              </div>
            </li>
          </ul>
        </div>

        <div className="feature-block">
          <h3>{t('whyChoose.competitive.title')}</h3>
          <ul>
            <li><strong>{t('whyChoose.competitive.item1Label')}</strong> {t('whyChoose.competitive.item1')}</li>
            <li><strong>{t('whyChoose.competitive.item2Label')}</strong> {t('whyChoose.competitive.item2')}</li>
            <li><strong>{t('whyChoose.competitive.item3Label')}</strong> {t('whyChoose.competitive.item3')}</li>
            <li>
              <strong>{t('whyChoose.competitive.item4Label')}</strong> {t('whyChoose.competitive.item4')}
              <div className="partner-logo-container">
                <img 
                  src={t('whyChoose.competitive.item4Image')} 
                  alt={t('whyChoose.competitive.item4ImageAlt')}
                  className="partner-logo"
                  width="619"
                  height="242"
                />
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="about-section stats-section">
        <h2>{t('track.title')}</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">{t('track.experience.number')}</div>
            <div className="stat-label">{t('track.experience.label')}</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{t('track.delivery.number')}</div>
            <div className="stat-label">{t('track.delivery.label')}</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{t('track.savings.number')}</div>
            <div className="stat-label">{t('track.savings.label')}</div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>{t('industries.title')}</h2>

        <div className="feature-block">
          <h3>{t('industries.it.title')}</h3>
          <p>
            {t('industries.it.description')}
          </p>
        </div>

        <div className="feature-block">
          <h3>{t('industries.publishing.title')}</h3>
          <p>
            {t('industries.publishing.description')}
          </p>
        </div>

        <div className="feature-block">
          <h3>{t('industries.insurance.title')}</h3>
          <p>
            {t('industries.insurance.description')}
          </p>
        </div>

        <p className="ready-expand">
          <strong>{t('industries.readyExpandLabel')}</strong> {t('industries.readyExpand')}
        </p>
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

export default AboutPage;
