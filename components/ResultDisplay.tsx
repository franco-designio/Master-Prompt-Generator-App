import React, { useState } from 'react';
import type { PromptResult, SavedPrompt } from '../types';
import { CopyIcon, CheckIcon, LightbulbIcon, BookmarkIcon, BookmarkFilledIcon } from './icons/Icons';

interface ResultDisplayProps {
  result: PromptResult | null;
  isLoading: boolean;
  error: string | null;
  t: (key: string) => string;
  onSave: (result: PromptResult, originalInput: string) => void;
  savedPrompts: SavedPrompt[];
  originalInput: string;
}

interface CopyButtonProps {
    textToCopy: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ textToCopy }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleCopy}
            className="p-2 bg-brand-surface rounded-md text-brand-grey hover:text-brand-white hover:bg-brand-subtle transition-colors"
            aria-label="Copy text"
        >
            {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
        </button>
    );
};

const SkeletonLoader: React.FC = () => (
    <div className="space-y-10 animate-fadeIn">
        <div className="bg-brand-surface p-6 rounded-xl border border-brand-subtle space-y-4">
            <div className="h-6 w-1/3 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
            <div className="space-y-3">
                <div className="h-4 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
                <div className="h-4 w-5/6 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
                <div className="h-4 w-4/6 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
            </div>
        </div>
        <div className="bg-brand-surface p-6 rounded-xl border border-brand-subtle space-y-4">
            <div className="h-6 w-1/3 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
            <div className="space-y-4">
                <div className="h-10 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
                <div className="h-10 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
                <div className="h-10 bg-brand-subtle rounded-md relative overflow-hidden"><div className="absolute inset-0 bg-white/10 transform -translate-x-full animate-shimmer"></div></div>
            </div>
        </div>
    </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error, t, onSave, savedPrompts, originalInput }) => {
  if (isLoading) {
    return <div className="mt-12"><SkeletonLoader /></div>;
  }

  if (error) {
    return (
      <div className="mt-12 p-4 bg-red-900/50 border border-red-500 text-red-200 rounded-lg animate-fadeIn" role="alert">
        <p><span className="font-bold">Error:</span> {error}</p>
      </div>
    );
  }

  if (!result) {
    return null;
  }
  
  const isSaved = savedPrompts.some(p => p.refinedPrompt === result.refinedPrompt);

  return (
    <div className="mt-12 space-y-10 animate-fadeIn">
      {/* Refined Prompt */}
      <div className="bg-brand-surface p-6 rounded-xl border border-brand-subtle">
        <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-medium tracking-wide text-brand-white">{t('refinedPromptTitle')}</h2>
             <button
                onClick={() => onSave(result, originalInput)}
                disabled={isSaved}
                className="flex items-center gap-2 text-sm py-2 px-3 rounded-lg bg-brand-subtle text-brand-grey hover:bg-brand-white hover:text-brand-black disabled:bg-brand-surface disabled:text-brand-white disabled:cursor-not-allowed transition-colors"
            >
                {isSaved ? <BookmarkFilledIcon className="w-5 h-5" /> : <BookmarkIcon className="w-5 h-5" />}
                {isSaved ? t('savedPrompt') : t('savePrompt')}
            </button>
        </div>
        <div className="relative">
            <p className="whitespace-pre-wrap leading-relaxed text-brand-grey text-lg pr-12 tracking-wide">{result.refinedPrompt}</p>
            <div className="absolute top-0 right-0">
                <CopyButton textToCopy={result.refinedPrompt} />
            </div>
        </div>
      </div>

      {/* Creative Suggestions */}
      <div>
        <h2 className="text-2xl font-medium tracking-wide mb-4 text-brand-white">{t('suggestionsTitle')}</h2>
        <ul className="space-y-4">
          {result.creativeSuggestions.map((suggestion, index) => (
            <li key={index} className="relative bg-brand-surface p-5 pr-16 rounded-xl border border-brand-subtle flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-subtle rounded-full flex items-center justify-center mt-1">
                <LightbulbIcon className="w-5 h-5 text-brand-white" />
              </div>
              <p className="flex-1 leading-relaxed text-brand-grey text-lg tracking-wide">{suggestion}</p>
              <div className="absolute top-1/2 -translate-y-1/2 right-4">
                <CopyButton textToCopy={suggestion} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};