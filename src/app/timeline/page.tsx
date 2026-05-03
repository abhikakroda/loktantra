'use client';

import { useState, useMemo } from 'react';
import { ELECTION_TIMELINE } from '@/lib/constants';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

const ERA_IDS = ['All', '1950s', '1960s-70s', '1980s-90s', '2000s', '2010s-24'] as const;

const ERA_KEY: Record<(typeof ERA_IDS)[number], string> = {
  All: 'timeline.eraAll',
  '1950s': 'timeline.era1950s',
  '1960s-70s': 'timeline.era6070',
  '1980s-90s': 'timeline.era8090',
  '2000s': 'timeline.era2000s',
  '2010s-24': 'timeline.era2010',
};

export default function TimelinePage() {
  const { t } = useLanguage();
  const [selectedEra, setSelectedEra] = useState<(typeof ERA_IDS)[number]>('All');

  const getEraFilter = (era: (typeof ERA_IDS)[number]) => {
    if (era === 'All') return () => true;
    const ranges: Record<string, (item: { year: number }) => boolean> = {
      '1950s': (item) => item.year >= 1950 && item.year < 1960,
      '1960s-70s': (item) => item.year >= 1960 && item.year < 1980,
      '1980s-90s': (item) => item.year >= 1980 && item.year < 2000,
      '2000s': (item) => item.year >= 2000 && item.year < 2010,
      '2010s-24': (item) => item.year >= 2010,
    };
    return ranges[era];
  };

  const filteredTimeline = useMemo(() => {
    const fn = getEraFilter(selectedEra);
    return ELECTION_TIMELINE.map((e, i) => ({ e, i })).filter(({ e }) => fn(e));
  }, [selectedEra]);

  return (
    <div className="min-h-screen pt-20">
      <PageHero
        headline={t('timeline.heroBig')}
        tagline={t('timeline.heroSmall')}
        description={t('timeline.heroDesc')}
      />

      <section className="section-padding bg-cream-warm">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-12">
            {ERA_IDS.map((era) => (
              <button
                key={era}
                type="button"
                onClick={() => setSelectedEra(era)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all border font-lang-picker ${
                  selectedEra === era
                    ? 'bg-navy text-cream border-navy'
                    : 'bg-white text-text2 border-border-lt hover:border-border hover:bg-cream-warm'
                }`}
              >
                {t(ERA_KEY[era])}
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-8">
              {filteredTimeline.map(({ e: item, i: ti }) => (
                <div key={`${item.year}-${ti}`} className="relative flex gap-6">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full border-[3px] border-navy/25 bg-cream ring-2 ring-cream-warm" />

                  <div className="flex-1 pb-8">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm font-semibold text-navy">{item.year}</span>
                      <div className="flex-1 h-px bg-border-lt" />
                    </div>
                    <div className="bg-white p-6 rounded-md border border-border-lt hover:border-border transition-all">
                      <h3 className="font-lang-picker text-xl font-semibold text-navy mb-2">{t(`tl.${ti}.event`)}</h3>
                      <p className="text-text2 font-lang-picker">{t(`tl.${ti}.desc`)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
