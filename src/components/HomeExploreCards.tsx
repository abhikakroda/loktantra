'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const DEST_KEYS = [
  'voterRegistration',
  'elections',
  'timeline',
  'quiz',
  'faq',
  'glossary',
] as const;

const HREF: Record<(typeof DEST_KEYS)[number], string> = {
  voterRegistration: '/voter-registration',
  elections: '/elections',
  timeline: '/timeline',
  quiz: '/quiz',
  faq: '/faq',
  glossary: '/glossary',
};

export default function HomeExploreCards() {
  const { t } = useLanguage();

  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {DEST_KEYS.map((key, i) => (
        <li key={key}>
          <Link
            href={HREF[key]}
            className="group flex flex-col h-full pl-5 pr-6 py-6 bg-cream rounded-md border border-border-lt card-hover hover:border-border"
          >
            <span className="font-mono text-xs text-text3 tabular-nums mb-4" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-lang-picker text-xl font-semibold text-navy group-hover:text-saffron-deep transition-colors leading-snug">
              {t(`dest.${key}.title`)}
            </h3>
            <p className="text-text2 text-sm leading-relaxed flex-1 mt-2 font-lang-picker">
              {t(`dest.${key}.blurb`)}
            </p>
            <span className="mt-5 text-sm font-medium text-navy/80 inline-flex items-center gap-1 border-b border-transparent group-hover:border-navy/40 pb-0.5 transition-colors w-fit">
              {t('home.continue')}
              <span aria-hidden className="text-text3 group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
