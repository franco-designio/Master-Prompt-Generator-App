import React, { useState } from 'react';
import type { SavedPrompt } from '../types';
import { CopyIcon, CheckIcon, LightbulbIcon, TrashIcon, TagIcon, XIcon } from './icons/Icons';

interface PromptCardProps {
  prompt: SavedPrompt;
  onDelete: (id: string) => void;
  onUpdateTags: (id: string, tags: string[]) => void;
  t: (key: string) => string;
}

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button onClick={handleCopy} className="p-2 bg-brand-surface rounded-md text-brand-grey hover:text-brand-white hover:bg-brand-subtle transition-colors">
            {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
        </button>
    );
};

export const PromptCard: React.FC<PromptCardProps> = ({ prompt, onDelete, onUpdateTags, t }) => {
  const [newTag, setNewTag] = useState('');

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newTag.trim()) {
      e.preventDefault();
      const updatedTags = [...new Set([...prompt.tags, newTag.trim()])];
      onUpdateTags(prompt.id, updatedTags);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const updatedTags = prompt.tags.filter(tag => tag !== tagToRemove);
    onUpdateTags(prompt.id, updatedTags);
  };

  return (
    <div className="bg-brand-surface p-6 rounded-xl border border-brand-subtle animate-fadeIn">
      {/* Original Input */}
      <div className="mb-4 border-b border-brand-subtle pb-4">
        <h3 className="text-sm font-semibold text-brand-grey uppercase tracking-widest mb-2">{t('originalInputTitle')}</h3>
        <p className="text-brand-white italic tracking-wide">"{prompt.originalInput}"</p>
      </div>

      {/* Refined Prompt */}
      <div className="relative mb-6">
        <h3 className="text-xl font-medium tracking-wide mb-3 text-brand-white">{t('refinedPromptTitle')}</h3>
        <div className="absolute top-0 right-0">
          <CopyButton textToCopy={prompt.refinedPrompt} />
        </div>
        <p className="whitespace-pre-wrap leading-relaxed text-brand-grey text-lg pr-12 tracking-wide">{prompt.refinedPrompt}</p>
      </div>

      {/* Creative Suggestions */}
      <div className="mb-6">
        <h3 className="text-xl font-medium tracking-wide mb-4 text-brand-white">{t('suggestionsTitle')}</h3>
        <ul className="space-y-3">
          {prompt.creativeSuggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-brand-subtle rounded-full flex items-center justify-center mt-1">
                <LightbulbIcon className="w-4 h-4 text-brand-white" />
              </div>
              <p className="flex-1 leading-relaxed text-brand-grey tracking-wide">{suggestion}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags & Actions */}
      <div className="border-t border-brand-subtle pt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
         <div className="flex-1">
            <h4 className="text-sm font-semibold text-brand-grey uppercase tracking-widest mb-2 flex items-center gap-2"><TagIcon className="w-4 h-4" />{t('tags')}</h4>
            <div className="flex flex-wrap items-center gap-2">
                {prompt.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 bg-brand-subtle text-brand-white text-sm font-medium px-2 py-1 rounded">
                        {tag}
                        <button onClick={() => handleRemoveTag(tag)} className="text-brand-grey hover:text-brand-white">
                            <XIcon className="w-3 h-3" />
                        </button>
                    </span>
                ))}
                 <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder={t('addTagPlaceholder')}
                    className="bg-transparent focus:outline-none text-sm p-1"
                />
            </div>
        </div>
        <div className="flex-shrink-0">
             <button
                onClick={() => onDelete(prompt.id)}
                className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors py-2 px-3 rounded-md hover:bg-red-900/50"
                aria-label={t('deletePrompt')}
            >
                <TrashIcon className="w-4 h-4" />
                <span>{t('deletePrompt')}</span>
            </button>
        </div>
      </div>
    </div>
  );
};
