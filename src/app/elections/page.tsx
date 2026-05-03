'use client';

import { ELECTION_TYPES, ELECTION_DATA } from '@/lib/constants';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

export default function ElectionsPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-20">
      <PageHero
        headline={t('elections.heroBig')}
        tagline={t('elections.heroSmall')}
        description={t('elections.heroDesc')}
      />

      <section className="section-padding bg-cream-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy font-lang-picker">
              {t('elections.levelsTitle')}
            </h2>
            <p className="text-text2 mt-3 font-lang-picker">{t('elections.levelsIntro')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ELECTION_TYPES.map((type, i) => (
              <article
                key={type.id}
                className="p-8 bg-white border border-border-lt rounded-md card-hover shadow-sm"
              >
                <div className="w-14 h-14 rounded-md border border-border bg-cream-warm flex items-center justify-center mb-5">
                  {type.icon === 'building' && (
                    <svg className="w-7 h-7 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16M3 21h18M9 7h1m-1 4h1m4-4h1m-1 4h1M9 21v-5a1 1 0 011-1h4a1 1 0 011 1v5"
                      />
                    </svg>
                  )}
                  {type.icon === 'users' && (
                    <svg className="w-7 h-7 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11"
                      />
                    </svg>
                  )}
                  {type.icon === 'home' && (
                    <svg className="w-7 h-7 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  )}
                </div>
                <h3 className="font-lang-picker text-2xl font-semibold text-navy mb-1">{t(`et.${i}.title`)}</h3>
                <p className="font-lang-picker text-sm text-text2 mb-4">{t(`et.${i}.line`)}</p>
                <p className="text-text2 leading-relaxed mb-6 font-lang-picker">{t(`et.${i}.desc`)}</p>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border-lt">
                  <span className="text-xs px-3 py-1 rounded-md border border-border-lt bg-cream text-text2 font-lang-picker">
                    {t(`et.${i}.meta1`)}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-md border border-border-lt bg-cream text-text2 font-lang-picker">
                    {t(`et.${i}.meta2`)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy font-lang-picker">
              {t('elections.tableTitle')}
            </h2>
            <p className="text-text2 mt-3 font-lang-picker">{t('elections.tableIntro')}</p>
          </div>

          <div className="overflow-x-auto rounded-md border border-border-lt shadow-sm">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="bg-cream-warm border-b border-border-lt">
                  <th className="py-4 px-5 font-mono text-xs text-text3 uppercase tracking-wider font-lang-picker">
                    {t('elections.thYear')}
                  </th>
                  <th className="py-4 px-5 font-mono text-xs text-text3 uppercase tracking-wider font-lang-picker">
                    {t('elections.thSeats')}
                  </th>
                  <th className="py-4 px-5 font-mono text-xs text-text3 uppercase tracking-wider font-lang-picker">
                    {t('elections.thTurnout')}
                  </th>
                  <th className="py-4 px-5 font-mono text-xs text-text3 uppercase tracking-wider font-lang-picker">
                    {t('elections.thAlliance')}
                  </th>
                  <th className="py-4 px-5 font-mono text-xs text-text3 uppercase tracking-wider font-lang-picker">
                    {t('elections.thWon')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {ELECTION_DATA.map((election, i) => (
                  <tr
                    key={election.year}
                    className="border-b border-border-lt last:border-0 hover:bg-cream-warm/80 transition-colors"
                  >
                    <td className="py-4 px-5 font-semibold text-navy">{t(`ed.${i}.year`)}</td>
                    <td className="py-4 px-5 text-text2">{t(`ed.${i}.seats`)}</td>
                    <td className="py-4 px-5 text-text2">{t(`ed.${i}.turnout`)}%</td>
                    <td className="py-4 px-5">
                      <span className="inline-block px-3 py-1 rounded-md text-xs font-medium border border-border bg-cream-warm text-navy font-lang-picker">
                        {t(`ed.${i}.winner`)}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-text2">
                      <div className="flex items-center gap-3">
                        <span className="tabular-nums">{t(`ed.${i}.margin`)}</span>
                        <div className="flex-1 max-w-[120px] h-1.5 bg-border-lt rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-navy/35"
                            style={{ width: `${Math.min(100, (Number(election.margin) / 543) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
