import React from 'react';

interface FooterProps {
  t: (key: string) => string;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="py-8 mt-12 md:mt-20 border-t border-brand-subtle">
      <div className="container mx-auto px-4 text-center text-brand-grey">
        <p className="tracking-wider">{t('footerText')}</p>
        <div className="mt-6">
          <a
            href="https://bento.me/francodesignio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-brand-grey hover:text-brand-white transition-colors duration-300"
            aria-label="FrancoDesignio Portfolio"
          >
            <p className="font-medium tracking-wider text-sm">/FrancoDesignio.</p>
            <p className="tracking-wide text-xs opacity-75 mt-1">Made with Rube Goldberg Machines and magic.</p>
          </a>
        </div>
      </div>
    </footer>
  );
};