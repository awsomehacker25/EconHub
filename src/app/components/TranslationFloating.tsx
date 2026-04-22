import React, { useState } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function TranslationFloating() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        aria-label={t('header.open_translations') || 'Open translations'}
        onClick={() => setOpen((s) => !s)}
        className={
          'fixed bottom-6 left-6 z-50 p-3 bg-primary text-primary-foreground rounded-full shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center justify-center w-12 h-12'
        }
      >
        <Globe className="size-5" />
        <span className="absolute -bottom-1 -left-1 text-[10px] bg-card border border-border text-muted-foreground rounded-full px-1.5 py-0.5">{(lang || 'en').toUpperCase()}</span>
      </button>

      {open && (
        <div className="fixed bottom-22 left-6 z-50 w-[95vw] max-w-sm transform rounded-lg border border-border bg-card p-2 shadow-lg transition-all">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div>
              <div className="text-sm font-medium text-foreground dark:text-muted-foreground">{t('header.translations') || 'Translations'}</div>
              <div className="text-xs text-muted-foreground">{t('header.translation_description') || 'Select your preferred language.'}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setOpen(false)} className="p-2 rounded-md hover:bg-muted" title="Close">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-2 px-4 pb-4">
            <label className="text-sm text-muted-foreground">{t('header.language') || 'Language'}</label>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as any)}
              className="w-full mt-2 bg-transparent border border-border rounded px-3 py-2 text-sm text-foreground dark:text-muted-foreground"
              aria-label={t('header.language_selector') || 'Language selector'}
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="es">Español</option>
              <option value="hi">हिन्दी</option>
              <option value="zh">中文</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
