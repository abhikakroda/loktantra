'use client';

import { useState, useMemo } from 'react';
import { GLOSSARY_TERMS } from '@/lib/constants';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

export default function GlossaryPage() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return GLOSSARY_TERMS.map((_, i) => i).filter((i) => {
      const term = t(`glossary.${i}.term`);
      const def = t(`glossary.${i}.def`);
      return term.toLowerCase().includes(q) || def.toLowerCase().includes(q);
    });
  }, [searchTerm, t]);

  return (
    <div className="min-h-screen pt-20">
      <PageHero
        headline={t('glossary.heroBig')}
        tagline={t('glossary.heroSmall')}
        description={t('glossary.heroDesc')}
      />

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="relative mb-8">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('glossary.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-4 border border-border-lt rounded-md text-lg focus:border-navy/25 focus:outline-none font-lang-picker"
            />
          </div>

          <p className="text-sm text-text3 mb-6 font-lang-picker">
            {t('glossary.countLabel').replace('{n}', String(filteredTerms.length))}
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredTerms.map((i) => (
              <div key={i} className="p-6 bg-cream border border-border-lt rounded-md hover:border-border transition-all">
                <h3 className="font-lang-picker text-xl font-semibold text-navy mb-2">{t(`glossary.${i}.term`)}</h3>
                <p className="text-text2 text-sm leading-relaxed font-lang-picker">{t(`glossary.${i}.def`)}</p>
              </div>
            ))}
          </div>

          {filteredTerms.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text3 font-lang-picker">
                {t('glossary.empty')} &quot;{searchTerm}&quot;
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
