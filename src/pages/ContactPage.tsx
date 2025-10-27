import React from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from './PageLayout';
import WidgetScript from '../components/WidgetScript';
import './ContactPage.css';

const ContactPage: React.FC = () => {
  const { t } = useTranslation('contact');
  
  return (
    <PageLayout
      className="contact-page"
      seoTitle={t('seo.title')}
      seoDescription={t('seo.description')}
      seoKeywords={t('seo.keywords')}
      ogTitle={t('seo.ogTitle')}
      ogDescription={t('seo.ogDescription')}
    >
      <section className="cta-section">
        <h1>{t('hero.title')}</h1>
        <h2>{t('hero.subtitle')}</h2>
        <p className="cta-intro">
            {t('intro.paragraph1')}
        </p>
        <p className="cta-intro">
            {t('intro.paragraph2')}
        </p>

        <div className="cta-options">
          <div className="cta-option">
            <div className="cta-icon">{t('cta.booking.icon')}</div>
            <h3>{t('cta.booking.title')}</h3>
            <p>
              <a
                href="https://cal.com/krzysztof-kucmierz"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-booking-link"
              >
                {t('cta.booking.link')}
              </a>
            </p>
            <p className="cta-option-note">
              {t('cta.booking.note')}
            </p>
          </div>

          <div className="cta-option">
            <div className="cta-icon">{t('cta.email.icon')}</div>
            <h3>{t('cta.email.title')}</h3>
            <p>
              <a href={`mailto:${t('cta.email.value')}`}>
                {t('cta.email.value')}
              </a>
            </p>
            <p className="cta-option-note">
              {t('cta.email.note')}
            </p>
          </div>

        </div>
      </section>

      <div className="contact-content">
        <section className="contact-info-section">
          <h2>{t('contactInfo.title')}</h2>

          <div className="contact-card">
            <div className="contact-icon">{t('contactInfo.email.icon')}</div>
            <h3>{t('contactInfo.email.title')}</h3>
            <p className="contact-detail">
              <a href={`mailto:${t('contactInfo.email.value')}`}>
                {t('contactInfo.email.value')}
              </a>
            </p>
            <p className="contact-note">
              {t('contactInfo.email.note')}
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">{t('contactInfo.linkedin.icon')}</div>
            <h3>{t('contactInfo.linkedin.title')}</h3>
            <p className="contact-detail">
              <a
                href={t('contactInfo.linkedin.link')}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('contactInfo.linkedin.value')}
              </a>
            </p>
            <p className="contact-note">
              {t('contactInfo.linkedin.note')}
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">{t('contactInfo.github.icon')}</div>
            <h3>{t('contactInfo.github.title')}</h3>
            <p className="contact-detail">
              <a
                href={t('contactInfo.github.link')}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('contactInfo.github.value')}
              </a>
            </p>
            <p className="contact-note">
              {t('contactInfo.github.note')}
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">{t('contactInfo.location.icon')}</div>
            <h3>{t('contactInfo.location.title')}</h3>
            <p className="contact-detail">
              {t('contactInfo.location.value')}
            </p>
            <p className="contact-note">
              {t('contactInfo.location.note')}
            </p>
          </div>
        </section>
      </div>

      <section className="faq-section">
        <h2>{t('faq.title')}</h2>

        <div className="faq-item">
          <h3>{t('faq.q1.question')}</h3>
          <p>
            {t('faq.q1.answer')}
          </p>
        </div>

        <div className="faq-item">
          <h3>{t('faq.q2.question')}</h3>
          <p>
            {t('faq.q2.answer')}
          </p>
        </div>

        <div className="faq-item">
          <h3>{t('faq.q3.question')}</h3>
          <p>
            {t('faq.q3.answer')}
          </p>
        </div>

        <div className="faq-item">
          <h3>{t('faq.q4.question')}</h3>
          <p>
            {t('faq.q4.answer')}
          </p>
        </div>

        <div className="faq-item">
          <h3>{t('faq.q5.question')}</h3>
          <p>
            {t('faq.q5.answer')}
          </p>
        </div>
      </section>
      <WidgetScript />
    </PageLayout>
  );
};

export default ContactPage;
