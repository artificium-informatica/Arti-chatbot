import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translations
import enCommon from '../locales/en/common.json';
import enLanding from '../locales/en/landing.json';
import enAbout from '../locales/en/about.json';
import enProducts from '../locales/en/products.json';
import enServices from '../locales/en/services.json';
import enPricing from '../locales/en/pricing.json';
import enContact from '../locales/en/contact.json';

import plCommon from '../locales/pl/common.json';
import plLanding from '../locales/pl/landing.json';
import plAbout from '../locales/pl/about.json';
import plProducts from '../locales/pl/products.json';
import plServices from '../locales/pl/services.json';
import plPricing from '../locales/pl/pricing.json';
import plContact from '../locales/pl/contact.json';

const resources = {
  en: {
    common: enCommon,
    landing: enLanding,
    about: enAbout,
    products: enProducts,
    services: enServices,
    pricing: enPricing,
    contact: enContact,
  },
  pl: {
    common: plCommon,
    landing: plLanding,
    about: plAbout,
    products: plProducts,
    services: plServices,
    pricing: plPricing,
    contact: plContact,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'user-locale',
    },
  });

export default i18n;
