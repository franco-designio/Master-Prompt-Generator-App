import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ResultDisplay } from './components/ResultDisplay';
import { Footer } from './components/Footer';
import { Library } from './components/Library';
import { enhancePrompt } from './services/geminiService';
import type { PromptResult, Language, SavedPrompt } from './types';
import { useLocalization } from './hooks/useLocalization';
import { useSavedPrompts } from './hooks/useSavedPrompts';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('es');
  const [userInput, setUserInput] = useState<string>('');
  const [result, setResult] = useState<PromptResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'generator' | 'library'>('generator');
  
  const { t } = useLocalization(language);
  const { savedPrompts, addPrompt, deletePrompt, updatePromptTags } = useSavedPrompts();
  
  useEffect(() => {
    setLanguage('es');
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!userInput.trim()) {
      setError(t('errorEmptyInput'));
      return;
    }
    if (!process.env.API_KEY) {
        setError(t('errorApiKeyMissing'));
        return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const enhancedResult = await enhancePrompt(userInput, language);
      setResult(enhancedResult);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : t('errorApi'));
    } finally {
      setIsLoading(false);
    }
  }, [userInput, language, t]);

  const handleSavePrompt = (promptToSave: PromptResult, originalInput: string) => {
    addPrompt(promptToSave, originalInput);
  };
  
  return (
    <div className="min-h-screen bg-brand-black text-brand-white font-sans font-medium">
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        t={t}
        setView={setView}
        savedPromptsCount={savedPrompts.length}
      />
      <main className="container mx-auto px-4 py-12 md:py-20 max-w-3xl">
        {view === 'generator' ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-5xl font-semibold text-brand-white pb-2 tracking-wider">
                {t('mainTitle')}
              </h1>
              <p className="text-lg md:text-xl text-brand-grey mt-4 max-w-xl mx-auto tracking-wide">
                {t('subTitle')}
              </p>
            </div>
            
            <PromptInput 
              value={userInput}
              onChange={setUserInput}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              t={t}
            />
            
            <ResultDisplay
              result={result}
              isLoading={isLoading}
              error={error}
              t={t}
              onSave={handleSavePrompt}
              savedPrompts={savedPrompts}
              originalInput={userInput}
            />
          </>
        ) : (
          <Library
            prompts={savedPrompts}
            onDelete={deletePrompt}
            onUpdateTags={updatePromptTags}
            t={t}
          />
        )}
      </main>
      <Footer t={t} />
    </div>
  );
};

export default App;