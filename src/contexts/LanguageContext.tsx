import React, { createContext, useContext, useEffect, useState } from 'react';
import translations from '../i18n/translations';

type Lang = 'en' | 'fr' | 'es' | 'hi' | 'zh';

type TFunc = (key: string, vars?: Record<string, any>) => string;

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: TFunc }>({
  lang: 'en',
  setLang: () => {},
  t: (k) => k,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('eh_lang') as Lang | null;
      if (stored && Object.keys(translations).includes(stored)) setLangState(stored);
    } catch (e) {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem('eh_lang', l);
    } catch (e) {}
  };

  const t: TFunc = (key, vars) => {
    const parts = key.split('.');
    let cur: any = translations[lang] || {};
    for (const p of parts) {
      cur = cur?.[p];
      if (cur == null) break;
    }
    let text = typeof cur === 'string' ? cur : key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        text = text.split(`{${k}}`).join(String(vars[k]));
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export default LanguageContext;
