import React from 'react';
import { SparklesIcon } from './icons/Icons';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  t: (key: string) => string;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onGenerate, isLoading, t }) => {
  return (
    <div className="bg-transparent p-0">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('inputPlaceholder')}
        rows={6}
        className="w-full p-4 bg-brand-surface border border-brand-subtle rounded-lg focus:ring-2 focus:ring-brand-white focus:border-brand-white transition-all duration-200 resize-none placeholder-brand-grey text-lg font-medium tracking-wide"
        disabled={isLoading}
      />
      <button
        onClick={onGenerate}
        disabled={isLoading || !value.trim()}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-brand-white text-brand-black font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:bg-opacity-90 disabled:bg-brand-subtle disabled:text-brand-grey disabled:cursor-not-allowed disabled:scale-100 tracking-wider"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {t('generatingButton')}
          </>
        ) : (
          <>
            <SparklesIcon className="w-5 h-5" />
            {t('generateButton')}
          </>
        )}
      </button>
    </div>
  );
};