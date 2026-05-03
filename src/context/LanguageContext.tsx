'use client';

import { LANGUAGES } from '@/lib/constants';
import {
  I18N_CACHE_VERSION,
  buildFlatEnglish,
  buildFlatHindi,
  chunkRecord,
} from '@/lib/i18n/flatCatalog';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export type SiteLang = (typeof LANGUAGES)[number]['code'];

const STORAGE_KEY = 'loktantra-lang';

const VALID_CODES = new Set<string>(LANGUAGES.map((l) => l.code));

function isSiteLang(value: string | null): value is SiteLang {
  return value !== null && VALID_CODES.has(value);
}

function cacheKey(lang: SiteLang) {
  return `loktantra-i18n-${lang}-v${I18N_CACHE_VERSION}`;
}

type LanguageContextValue = {
  lang: SiteLang;
  setLang: (lang: SiteLang) => void;
  ready: boolean;
  /** Flat UI strings for current language */
  flat: Record<string, string>;
  i18nLoading: boolean;
  i18nError: string | null;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

async function translateFullViaApi(
  lang: SiteLang,
  source: Record<string, string>
): Promise<Record<string, string>> {
  const meta = LANGUAGES.find((l) => l.code === lang);
  const targetName = meta?.en ?? lang;
  const chunks = chunkRecord(source, 38);
  const results = await Promise.all(
    chunks.map(async (chunk) => {
      const res = await fetch('/api/i18n/translate-chunk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetLang: lang, targetName, chunk }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error ?? res.statusText);
      }
      const data = (await res.json()) as { chunk?: Record<string, string> };
      if (!data.chunk) throw new Error('Invalid translation response');
      return data.chunk;
    })
  );
  const merged = results.reduce((acc, c) => ({ ...acc, ...c }), {} as Record<string, string>);
  for (const k of Object.keys(source)) {
    if (typeof merged[k] !== 'string' || merged[k].trim() === '') {
      merged[k] = source[k];
    }
  }
  return merged;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SiteLang>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return isSiteLang(stored) ? stored : 'en';
    } catch {
      return 'en';
    }
  });
  const [translatedFlat, setTranslatedFlat] = useState<Record<string, string> | null>(null);
  const [i18nLoadingState, setI18nLoadingState] = useState(false);
  const [i18nErrorState, setI18nErrorState] = useState<string | null>(null);
  const loadSeq = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const seq = ++loadSeq.current;

    if (lang === 'en' || lang === 'hi') {
      return;
    }

    let cancelled = false;
    (async () => {
      setI18nErrorState(null);
      try {
        const cached = localStorage.getItem(cacheKey(lang));
        if (cached) {
          const parsed = JSON.parse(cached) as Record<string, string>;
          if (seq === loadSeq.current) {
            setTranslatedFlat(parsed);
            setI18nLoadingState(false);
          }
          return;
        }
      } catch {
        /* ignore bad cache */
      }

      setI18nLoadingState(true);
      const source = buildFlatEnglish();
      try {
        const translated = await translateFullViaApi(lang, source);
        if (cancelled || seq !== loadSeq.current) return;
        try {
          localStorage.setItem(cacheKey(lang), JSON.stringify(translated));
        } catch {
          /* quota */
        }
        setTranslatedFlat(translated);
        setI18nLoadingState(false);
      } catch (e) {
        if (cancelled || seq !== loadSeq.current) return;
        setI18nErrorState(e instanceof Error ? e.message : 'Translation failed');
        setTranslatedFlat(null);
        setI18nLoadingState(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [lang]);

  const flat = useMemo(() => {
    if (lang === 'en') return buildFlatEnglish();
    if (lang === 'hi') return buildFlatHindi();
    return translatedFlat ?? buildFlatEnglish();
  }, [lang, translatedFlat]);

  const i18nLoading = lang === 'en' || lang === 'hi' ? false : i18nLoadingState;
  const i18nError = lang === 'en' || lang === 'hi' ? null : i18nErrorState;

  const t = useCallback(
    (key: string) => {
      const v = flat[key];
      if (v !== undefined && v !== '') return v;
      const fb = buildFlatEnglish()[key];
      return fb ?? key;
    },
    [flat]
  );

  const setLang = useCallback((next: SiteLang) => {
    setLangState(next);
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      ready: true,
      flat,
      i18nLoading,
      i18nError,
      t,
    }),
    [lang, setLang, flat, i18nLoading, i18nError, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}

export function useT() {
  return useLanguage().t;
}
