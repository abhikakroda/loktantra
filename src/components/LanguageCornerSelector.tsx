'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { LANGUAGES } from '@/lib/constants';
import { useLanguage, type SiteLang } from '@/context/LanguageContext';

export default function LanguageCornerSelector() {
  const { lang, setLang, t, i18nError } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      const el = rootRef.current;
      if (el && !el.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const pick = (code: SiteLang) => {
    setLang(code);
    close();
  };

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div ref={rootRef} className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-[100] font-sans">
      <div
        className={`absolute bottom-14 left-0 w-[min(calc(100vw-2rem),18rem)] rounded-xl border border-border bg-white shadow-xl overflow-hidden transition-all duration-200 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <div className="px-4 py-3 border-b border-border-lt bg-cream-warm">
          <p className="text-xs font-semibold uppercase tracking-wide text-text3 font-lang-picker">{t('lang.pickerTitle')}</p>
          <p className="text-[11px] text-text3 mt-1 leading-snug font-lang-picker">{t('lang.pickerHint')}</p>
          {i18nError && (
            <p className="text-[11px] text-red-800 mt-2 leading-snug font-lang-picker" role="alert">
              {i18nError}
            </p>
          )}
        </div>
        <ul className="font-lang-picker max-h-[min(22rem,50vh)] overflow-y-auto py-1" role="listbox" aria-label={t('lang.pickerAria')}>
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={lang === l.code}
                onClick={() => pick(l.code)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex flex-col gap-0.5 ${
                  lang === l.code ? 'bg-navy text-cream' : 'text-text hover:bg-cream-warm'
                }`}
              >
                <span className="font-medium leading-snug">{l.native}</span>
                <span className={`text-xs ${lang === l.code ? 'text-cream/70' : 'text-text3'}`}>
                  {l.en}
                  <span className="text-text3"> · </span>
                  {l.region}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`ui-focus flex items-center gap-2 rounded-lg border pl-3 pr-4 py-2.5 text-sm font-semibold shadow-sm transition-colors ${
          open
            ? 'border-navy bg-navy text-cream'
            : 'border-border bg-cream text-navy hover:border-navy/15 hover:bg-cream-warm'
        }`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('lang.pickerAria')}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-warm text-navy" aria-hidden>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3.055 13H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </span>
        <span className="hidden sm:inline max-w-[7rem] truncate md:max-w-[9rem]">{current.native}</span>
        <span className="sm:hidden font-mono text-[10px] uppercase tracking-wide">{current.code}</span>
      </button>
    </div>
  );
}
