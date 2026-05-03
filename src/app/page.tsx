'use client';

import Link from 'next/link';
import { STATS } from '@/lib/constants';
import HomeExploreCards from '@/components/HomeExploreCards';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="relative min-h-[82vh] flex flex-col justify-center border-b border-border bg-cream paper-grain overflow-hidden pt-[4.5rem]">
        <div className="absolute inset-0 jaali-faint opacity-50 pointer-events-none" aria-hidden />
        <div className="absolute top-0 left-0 right-0 tricolor-bar" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 py-24 text-center">
          <p className="font-devanagari text-saffron text-lg md:text-xl mb-5 tracking-wide">{t('home.kicker')}</p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-navy mb-6 leading-[1.12] font-lang-picker">
            {t('home.h1a')}
            <br />
            <span className="italic text-text2">{t('home.h1b')}</span>
          </h1>

          <p className="text-lg text-text2 max-w-xl mx-auto mb-10 leading-relaxed font-lang-picker">{t('home.intro')}</p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-20">
            <Link
              href="/voter-registration"
              className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-navy text-cream text-sm font-semibold tracking-wide hover:bg-navy-mid transition-colors font-lang-picker"
            >
              {t('home.ctaRegister')}
            </Link>
            <Link
              href="/elections"
              className="inline-flex items-center justify-center px-8 py-3 rounded-md border border-border text-navy text-sm font-semibold hover:border-navy/30 hover:bg-cream-warm transition-colors font-lang-picker"
            >
              {t('home.ctaElections')}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 pt-10 border-t border-border max-w-3xl mx-auto text-left md:text-center">
            <div>
              <div className="text-2xl md:text-3xl font-serif font-semibold text-navy tabular-nums">{STATS.voters}</div>
              <div className="text-xs uppercase tracking-wider text-text3 mt-2 font-lang-picker">
                {t('home.statVotersLabel')}
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-serif font-semibold text-navy tabular-nums">{STATS.constituencies}</div>
              <div className="text-xs uppercase tracking-wider text-text3 mt-2 font-lang-picker">
                {t('home.statSeatsLabel')}
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-serif font-semibold text-navy tabular-nums">{STATS.pollingStations}</div>
              <div className="text-xs uppercase tracking-wider text-text3 mt-2 font-lang-picker">
                {t('home.statPollingLabel')}
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-serif font-semibold text-navy tabular-nums">{STATS.statesUTs}</div>
              <div className="text-xs uppercase tracking-wider text-text3 mt-2 font-lang-picker">
                {t('home.statStatesLabel')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-warm relative border-b border-border-lt">
        <div className="absolute inset-0 motif-dots pointer-events-none opacity-40" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 md:mb-14 max-w-xl">
            <p className="font-devanagari text-saffron text-sm mb-2">{t('home.exploreKicker')}</p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy font-lang-picker">{t('home.exploreTitle')}</h2>
            <p className="text-text2 mt-3 leading-relaxed font-lang-picker">{t('home.exploreIntro')}</p>
          </div>

          <HomeExploreCards />
        </div>
      </section>

      <section className="py-16 md:py-20 bg-navy text-cream/90 px-4 border-t border-navy-mid">
        <div className="max-w-xl mx-auto text-center">
          <p className="font-devanagari text-saffron-pale/90 text-sm mb-3">{t('home.readyKicker')}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-cream mb-4 font-lang-picker">{t('home.readyTitle')}</h2>
          <p className="text-cream/55 text-sm leading-relaxed mb-8 font-lang-picker">{t('home.readyIntro')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://www.nvsp.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3 rounded-md bg-cream text-navy text-sm font-semibold hover:bg-cream-warm transition-colors font-lang-picker"
            >
              {t('home.nvsp')}
            </a>
            <Link
              href="/faq"
              className="inline-flex items-center justify-center px-7 py-3 rounded-md border border-cream/25 text-cream/90 text-sm font-medium hover:bg-white/5 transition-colors font-lang-picker"
            >
              {t('home.readFaq')}
            </Link>
          </div>
        </div>
        <div className="max-w-xs mx-auto mt-12">
          <div className="tricolor-bar opacity-80" />
        </div>
      </section>
    </div>
  );
}
