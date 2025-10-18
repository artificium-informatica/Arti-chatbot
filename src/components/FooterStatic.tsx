import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import LegalInfoModal from './LegalInfoModal';
import { LanguageSwitcher } from './LanguageSwitcher';
import './Footer.css';

type LegalLocale = 'pl' | 'en';

/**
 * FooterStatic component for static pages (with i18n support)
 * Displays localized copyright, legal information link, and language switcher
 * For chat page, use Footer component instead
 */
const FooterStatic: React.FC = () => {
  const { t, i18n } = useTranslation('common');
  const [legalModalState, setLegalModalState] = useState<{ open: boolean; locale: LegalLocale }>({ 
    open: false, 
    locale: i18n.language as LegalLocale || 'en' 
  });

  const openLegal = (locale: LegalLocale) => {
    setLegalModalState({ open: true, locale });
  };

  const closeLegal = () => setLegalModalState(prev => ({ ...prev, open: false }));

  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            {t('footer.copyright')}
            {' | '}
            <button
              onClick={() => openLegal(i18n.language as LegalLocale)}
              className="footer-link footer-button"
              type="button"
            >
              {t('footer.legalInfo')}
            </button>
          </p>
          
          {/* Language Switcher in Footer */}
          <LanguageSwitcher variant="footer" />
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

export default FooterStatic;
