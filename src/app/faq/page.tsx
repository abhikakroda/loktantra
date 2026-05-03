'use client';

import { useState, useMemo } from 'react';
import { FAQ_DATA } from '@/lib/constants';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

type CatFilter = 'all' | number;

export default function FAQPage() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCat, setSelectedCat] = useState<CatFilter>('all');

  const categoryButtons = useMemo(
    () => [{ key: 'all' as const, label: t('faq.filterAll') }, ...FAQ_DATA.map((_, i) => ({ key: i as number, label: t(`faq.cat.${i}`) }))],
    [t]
  );

  const filteredFAQ = useMemo(() => {
    if (selectedCat === 'all') return FAQ_DATA.flatMap((f) => f.questions);
    return FAQ_DATA[selectedCat]?.questions ?? [];
  }, [selectedCat]);

  return (
    <div className="min-h-screen pt-20">
      <PageHero
        headline={t('faq.heroBig')}
        tagline={t('faq.heroSmall')}
        description={t('faq.heroDesc')}
      />

      <section className="section-padding bg-cream-warm">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-10">
            {categoryButtons.map((btn) => (
              <button
                key={String(btn.key)}
                type="button"
                onClick={() => {
                  setSelectedCat(btn.key === 'all' ? 'all' : btn.key);
                  setOpenIndex(null);
                }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all border font-lang-picker ${
                  selectedCat === btn.key
                    ? 'bg-navy text-cream border-navy'
                    : 'bg-white text-text2 border-border-lt hover:bg-cream-warm hover:text-navy'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredFAQ.map((item, index) => {
              const ci = FAQ_DATA.findIndex((f) => f.questions.includes(item));
              const qi = FAQ_DATA[ci]?.questions.indexOf(item) ?? 0;
              const globalIndex = ci * 100 + qi;

              return (
                <div key={globalIndex} className="bg-white rounded-xl border border-border-lt overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-semibold text-navy pr-4 font-lang-picker">{t(`faq.${ci}.${qi}.q`)}</span>
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-md border flex items-center justify-center transition-transform ${
                        openIndex === globalIndex ? 'bg-navy border-navy rotate-45' : 'border-border'
                      }`}
                    >
                      <svg
                        className={`w-4 h-4 ${openIndex === globalIndex ? 'text-cream' : 'text-text3'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                      </svg>
                    </div>
                  </button>
                  {openIndex === globalIndex && (
                    <div className="px-5 pb-5">
                      <p className="text-text2 leading-relaxed font-lang-picker">{t(`faq.${ci}.${qi}.a`)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
