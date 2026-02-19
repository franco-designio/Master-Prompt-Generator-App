import { useState, useEffect } from 'react';
import type { SavedPrompt, PromptResult } from '../types';

const STORAGE_KEY = 'master-prompt-generator-saved-prompts';

export const useSavedPrompts = () => {
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);

  useEffect(() => {
    try {
      const storedItems = localStorage.getItem(STORAGE_KEY);
      if (storedItems) {
        setSavedPrompts(JSON.parse(storedItems));
      }
    } catch (error) {
      console.error("Failed to load saved prompts from localStorage", error);
    }
  }, []);

  const persistPrompts = (prompts: SavedPrompt[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
    } catch (error) {
      console.error("Failed to save prompts to localStorage", error);
    }
  };

  const addPrompt = (promptResult: PromptResult, originalInput: string) => {
    const newPrompt: SavedPrompt = {
      ...promptResult,
      id: `prompt_${Date.now()}`,
      originalInput,
      timestamp: Date.now(),
      tags: [],
    };
    setSavedPrompts(prevPrompts => {
      const updatedPrompts = [...prevPrompts, newPrompt];
      persistPrompts(updatedPrompts);
      return updatedPrompts;
    });
  };

  const deletePrompt = (promptId: string) => {
    setSavedPrompts(prevPrompts => {
      const updatedPrompts = prevPrompts.filter(p => p.id !== promptId);
      persistPrompts(updatedPrompts);
      return updatedPrompts;
    });
  };

  const updatePromptTags = (promptId: string, tags: string[]) => {
    setSavedPrompts(prevPrompts => {
      const updatedPrompts = prevPrompts.map(p =>
        p.id === promptId ? { ...p, tags } : p
      );
      persistPrompts(updatedPrompts);
      return updatedPrompts;
    });
  };

  return { savedPrompts, addPrompt, deletePrompt, updatePromptTags };
};
