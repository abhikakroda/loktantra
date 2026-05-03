'use client';

import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

const FF_FEATURES = ['ff.f0', 'ff.f1', 'ff.f2', 'ff.f3', 'ff.f4'] as const;
const FF_TECH = ['ff.t0', 'ff.t1', 'ff.t2', 'ff.t3'] as const;
const FF_STAND = ['ff.s0', 'ff.s1', 'ff.s2', 'ff.s3', 'ff.s4'] as const;
const FF_SCOPE = ['ff.u0', 'ff.u1', 'ff.u2', 'ff.u3', 'ff.u4'] as const;

export default function FutureForceAvrPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-20">
      <PageHero headline={t('ff.heroBig')} tagline={t('ff.heroSmall')} description={t('ff.heroDesc')} />

      <section className="section-padding bg-amber-50/90 border-y border-amber-100">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-sm text-amber-950/90 leading-relaxed font-lang-picker">{t('ff.disclaimer')}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-navy mb-4 font-lang-picker">{t('ff.whatTitle')}</h2>
          <p className="text-text2 leading-relaxed mb-6 font-lang-picker">{t('ff.whatBody')}</p>
        </div>
      </section>

      <section className="section-padding bg-cream-warm">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-navy mb-10 text-center font-lang-picker">
            {t('ff.featuresTitle')}
          </h2>
          <ul className="grid md:grid-cols-2 gap-6 list-none p-0 m-0">
            {FF_FEATURES.map((pfx) => (
              <li key={pfx} className="p-6 bg-white rounded-xl border border-border-lt shadow-sm">
                <h3 className="font-lang-picker text-xl font-semibold text-navy mb-2">{t(`${pfx}.title`)}</h3>
                <p className="text-text2 text-sm leading-relaxed m-0 font-lang-picker">{t(`${pfx}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-navy mb-10 text-center font-lang-picker">{t('ff.techTitle')}</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {FF_TECH.map((pfx) => (
              <article key={pfx} className="flex gap-4 p-5 rounded-xl border border-border-lt bg-cream/50">
                <div className="w-0.5 shrink-0 rounded-full bg-navy/20 self-stretch min-h-[2.5rem]" aria-hidden />
                <div>
                  <h3 className="font-semibold text-navy mb-1 font-lang-picker">{t(`${pfx}.title`)}</h3>
                  <p className="text-text2 text-sm leading-relaxed m-0 font-lang-picker">{t(`${pfx}.body`)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy text-cream/90 border-t border-navy-mid">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-semibold mb-8 text-center text-cream font-lang-picker">
            {t('ff.standoutTitle')}
          </h2>
          <ul className="space-y-4 text-cream/70 text-sm md:text-base leading-relaxed">
            {FF_STAND.map((k) => (
              <li key={k} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cream/35" aria-hidden />
                <span className="font-lang-picker">{t(k)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-cream-warm">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-navy mb-8 text-center font-lang-picker">{t('ff.scopeTitle')}</h2>
          <ol className="space-y-4 text-text2 list-decimal list-inside marker:text-navy marker:font-semibold">
            {FF_SCOPE.map((k) => (
              <li key={k} className="pl-1 font-lang-picker">
                {t(k)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-white border-t border-border-lt">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-text2 text-sm mb-6 leading-relaxed font-lang-picker">{t('ff.ctaIntro')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/voter-registration"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-navy text-cream text-sm font-semibold hover:bg-navy-mid transition-colors font-lang-picker"
            >
              {t('ff.ctaGuide')}
            </Link>
            <a
              href="https://www.nvsp.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border text-navy text-sm font-semibold hover:bg-cream-warm transition-colors bg-white font-lang-picker"
            >
              {t('ff.ctaNvsp')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
