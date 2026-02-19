import React from 'react';
import type { SavedPrompt } from '../types';
import { PromptCard } from './PromptCard';
import { BookOpenIcon } from './icons/Icons';

interface LibraryProps {
  prompts: SavedPrompt[];
  onDelete: (id: string) => void;
  onUpdateTags: (id: string, tags: string[]) => void;
  t: (key: string) => string;
}

export const Library: React.FC<LibraryProps> = ({ prompts, onDelete, onUpdateTags, t }) => {
  const sortedPrompts = [...prompts].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-semibold text-brand-white pb-2 tracking-wider">
          {t('libraryTitle')}
        </h1>
      </div>

      {sortedPrompts.length === 0 ? (
        <div className="text-center py-16 px-6 bg-brand-surface border border-brand-subtle rounded-xl">
            <BookOpenIcon className="w-16 h-16 mx-auto text-brand-grey" />
            <p className="mt-6 text-xl text-brand-grey max-w-md mx-auto tracking-wide">{t('libraryEmpty')}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedPrompts.map(prompt => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              onDelete={onDelete}
              onUpdateTags={onUpdateTags}
              t={t}
            />
          ))}
        </div>
      )}
    </div>
  );
};
