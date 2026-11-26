import { useEffect, useState } from 'react';
import type { Lang } from '../../i18n/dictionary';

function readInitialLang(fallback: Lang = 'es'): Lang {
  if (typeof document !== 'undefined') {
    const docLang = document.documentElement.lang;
    if (docLang === 'es' || docLang === 'en') return docLang;
  }
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem('vn-lang');
    if (stored === 'es' || stored === 'en') return stored;
  }
  return fallback;
}

export function useLang(initialLang: Lang = 'es'): Lang {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    setLang(readInitialLang(initialLang));

    const handleLangChange = (event: Event) => {
      const custom = event as CustomEvent<{ lang?: Lang }>;
      const next = custom.detail?.lang;
      if (next === 'es' || next === 'en') {
        setLang(next);
      }
    };

    document.addEventListener('vn:langchange', handleLangChange);
    return () => document.removeEventListener('vn:langchange', handleLangChange);
  }, [initialLang]);

  return lang;
}
