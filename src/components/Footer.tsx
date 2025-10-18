import React, { useState } from 'react';
import LegalInfoModal from './LegalInfoModal';
import './Footer.css';

type LegalLocale = 'pl' | 'en';

/**
 * Footer component for Chat page (non-localized)
 * Displays company attribution and legal information links in both languages
 * For static pages, use FooterStatic component instead
 */
const Footer: React.FC = () => {
  const [legalModalState, setLegalModalState] = useState<{ open: boolean; locale: LegalLocale }>({ open: false, locale: 'pl' });

  const openLegal = (locale: LegalLocale) => {
    setLegalModalState({ open: true, locale });
  };

  const closeLegal = () => setLegalModalState(prev => ({ ...prev, open: false }));

  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            Powered by{' '}
            <a
              href="https://www.linkedin.com/company/artificium-informatica"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Artificium Informatica
            </a>
            {' | '}
            <button
              onClick={() => openLegal('pl')}
              className="footer-link footer-button"
              type="button"
            >
              PL: Informacje prawne
            </button>
            {' | '}
            <button
              onClick={() => openLegal('en')}
              className="footer-link footer-button"
              type="button"
            >
              EN: Legal Info
            </button>
          </p>
        </div>
      </footer>
      <LegalInfoModal
        isOpen={legalModalState.open}
        onClose={closeLegal}
        filePath={legalModalState.locale === 'pl' ? '/legal_info_pl.md' : '/legal_info_en.md'}
        locale={legalModalState.locale}
      />
    </>
  );
};

export default Footer;