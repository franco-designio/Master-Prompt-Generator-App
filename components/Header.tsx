import React from 'react';
import type { Language } from '../types';
import { LanguageIcon, LogoIcon, BookOpenIcon } from './icons/Icons';

interface HeaderProps {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  setView: (view: 'generator' | 'library') => void;
  savedPromptsCount: number;
}

export const Header: React.FC<HeaderProps> = ({ language, setLanguage, t, setView, savedPromptsCount }) => {
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  return (
    <header className="sticky top-0 z-10 border-b border-brand-subtle bg-brand-black/80 backdrop-blur-sm">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <button onClick={() => setView('generator')} className="flex items-center gap-3" aria-label={t('mainTitle')}>
          <LogoIcon className="h-6 w-auto text-brand-white" />
          <span className="text-lg font-medium tracking-wider">{t('mainTitle')}</span>
        </button>
        <div className="flex items-center gap-2">
           <button
            onClick={() => setView('library')}
            className="p-2 relative rounded-full text-brand-grey hover:text-brand-white hover:bg-brand-surface transition-colors"
            aria-label={t('myLibrary')}
          >
            <BookOpenIcon className="w-6 h-6" />
            {savedPromptsCount > 0 && (
              <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-brand-white text-brand-black text-xs font-bold transform -translate-y-1/4 translate-x-1/4">
                {savedPromptsCount}
              </span>
            )}
          </button>
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-full text-brand-grey hover:text-brand-white hover:bg-brand-surface transition-colors"
            aria-label={t('languageToggle')}
          >
            <LanguageIcon className="w-6 h-6" />
          </button>
        </div>
      </nav>
    </header>
  );
};