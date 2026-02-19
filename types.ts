export type Language = 'en' | 'es';

export interface PromptResult {
  refinedPrompt: string;
  creativeSuggestions: string[];
}

export interface SavedPrompt extends PromptResult {
  id: string;
  originalInput: string;
  timestamp: number;
  tags: string[];
}

export type LocaleStrings = {
  [key: string]: string | LocaleStrings;
};

export type Locales = {
  en: LocaleStrings;
  es: LocaleStrings;
};