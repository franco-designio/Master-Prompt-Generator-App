
import { useCallback } from 'react';
import type { Language, LocaleStrings } from '../types';
import { locales } from '../constants/locales';

export const useLocalization = (language: Language) => {
  const t = useCallback((key: string): string => {
    const keys = key.split('.');
    let result: string | LocaleStrings | undefined = locales[language];
    
    for (const k of keys) {
      if (typeof result === 'object' && result !== null && k in result) {
        result = (result as LocaleStrings)[k];
      } else {
        return key; // Return the key itself if not found
      }
    }
    
    return typeof result === 'string' ? result : key;
  }, [language]);

  return { t };
};
