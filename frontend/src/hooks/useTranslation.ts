/**
 * Translation hook
 */

import { useLanguage } from '@/contexts/LanguageContext';
import enTranslations from '@/locales/en.json';
import hiTranslations from '@/locales/hi.json';

type TranslationKey = keyof typeof enTranslations;

const translations = {
  en: enTranslations,
  hi: hiTranslations,
};

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: TranslationKey): string => {
    return translations[language][key] || key;
  };

  return { t, language };
}
