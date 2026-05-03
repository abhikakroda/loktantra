'use client';

import Link from 'next/link';
import { VOTING_STEPS } from '@/lib/constants';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

export default function VoterRegistrationPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-20">
      <PageHero
        headline={t('vote.heroBig')}
        tagline={t('vote.heroSmall')}
        description={t('vote.heroDesc')}
      />

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid gap-6">
            {VOTING_STEPS.map((step, index) => (
              <div
                key={step.id}
                className="flex gap-6 p-6 bg-cream rounded-md border border-border-lt hover:border-border transition-all"
              >
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-md border flex items-center justify-center font-serif font-semibold text-xl ${
                    index % 2 === 0
                      ? 'bg-navy text-cream border-navy'
                      : 'bg-cream-warm text-navy border-border'
                  }`}
                >
                  {step.id}
                </div>
                <div className="flex-1">
                  <h3 className="font-lang-picker text-2xl font-semibold text-navy mb-3">
                    {t(`vs.${index}.title`)}
                  </h3>
                  <p className="text-text2 font-lang-picker">{t(`vs.${index}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-warm">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-navy mb-8 text-center font-lang-picker">{t('vote.needTitle')}</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-md border border-border-lt text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-md border border-border bg-cream-warm flex items-center justify-center">
                <svg className="w-6 h-6 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy mb-2 font-lang-picker">{t('vote.needCitizenTitle')}</h3>
              <p className="text-text2 text-sm font-lang-picker">{t('vote.needCitizenBody')}</p>
            </div>

            <div className="bg-white p-6 rounded-md border border-border-lt text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-md border border-border bg-cream-warm flex items-center justify-center">
                <svg className="w-6 h-6 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy mb-2 font-lang-picker">{t('vote.needAgeTitle')}</h3>
              <p className="text-text2 text-sm font-lang-picker">{t('vote.needAgeBody')}</p>
            </div>

            <div className="bg-white p-6 rounded-md border border-border-lt text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-md border border-border bg-cream-warm flex items-center justify-center">
                <svg className="w-6 h-6 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy mb-2 font-lang-picker">{t('vote.needAddressTitle')}</h3>
              <p className="text-text2 text-sm font-lang-picker">{t('vote.needAddressBody')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white border-y border-border-lt">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-text3 mb-2 font-lang-picker">
            {t('vote.avrKicker')}
          </p>
          <h2 className="font-serif text-2xl font-bold text-navy mb-3 font-lang-picker">{t('vote.avrTitle')}</h2>
          <p className="text-text2 text-sm leading-relaxed mb-4 font-lang-picker">{t('vote.avrBody')}</p>
          <Link
            href="/future-force-avr"
            className="inline-flex text-sm font-semibold text-navy underline-offset-4 hover:text-saffron-deep hover:underline font-lang-picker"
          >
            {t('vote.avrLink')}
          </Link>
        </div>
      </section>

      <section className="section-padding bg-navy border-t border-navy-mid">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-semibold text-cream mb-4 font-lang-picker">{t('vote.ctaTitle')}</h2>
          <p className="text-cream/55 mb-8 text-sm font-lang-picker">{t('vote.ctaIntro')}</p>
          <a
            href="https://www.nvsp.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-cream text-navy text-sm font-semibold rounded-md hover:bg-cream-warm transition-colors font-lang-picker"
          >
            {t('vote.ctaButton')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
