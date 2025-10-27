import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import './LanguageSwitcher.css';

interface LanguageSwitcherProps {
  variant?: 'header' | 'footer';
}

export function LanguageSwitcher({ variant = 'header' }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation('common');
  const navigate = useNavigate();
  const location = useLocation();
  
  const currentLocale = i18n.language;
  
  const switchLanguage = (newLocale: string) => {
    if (newLocale === currentLocale) return;
    
    // Replace locale in current path
    const currentPath = location.pathname;
    const newPath = currentPath.replace(/^\/(en|pl)/, `/${newLocale}`);
    
    // Update i18n
    i18n.changeLanguage(newLocale);
    localStorage.setItem('user-locale', newLocale);
    document.documentElement.lang = newLocale;
    
    // Navigate to new path
    navigate(newPath);
  };
  
  return (
    <div className={`language-switcher language-switcher--${variant}`}>
      {/* <span className="language-switcher__label">{t('footer.language')}</span> */}
      <button
        className={`language-switcher__button ${currentLocale === 'en' ? 'active' : ''}`}
        onClick={() => switchLanguage('en')}
        aria-label={t('accessibility.switchLanguage', { language: 'English' })}
      >
        English
      </button>
      <span className="language-switcher__separator">|</span>
      <button
        className={`language-switcher__button ${currentLocale === 'pl' ? 'active' : ''}`}
        onClick={() => switchLanguage('pl')}
        aria-label={t('accessibility.switchLanguage', { language: 'Polski' })}
      >
        Polski
      </button>
    </div>
  );
}
