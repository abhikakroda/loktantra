'use client';

import { useLanguage } from '@/context/LanguageContext';

type PageHeroProps = {
  /** Main heading (larger) — any script */
  headline: string;
  /** Optional smaller line above the headline (may be another script) */
  tagline: string;
  description: string;
};

export default function PageHero({ headline, tagline, description }: PageHeroProps) {
  const { lang } = useLanguage();
  const showTag = tagline.trim().length > 0;
  const headlineClass =
    lang === 'en'
      ? 'font-serif text-4xl md:text-5xl font-semibold text-navy mb-4 leading-tight'
      : 'font-lang-picker text-3xl md:text-4xl lg:text-5xl font-semibold text-navy mb-4 leading-tight';

  return (
    <section className="relative bg-cream border-b border-border overflow-hidden paper-grain">
      <div className="absolute inset-0 jaali-faint pointer-events-none opacity-60" aria-hidden />
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 md:py-20 text-center">
        {showTag && (
          <p className="font-lang-picker text-text3 text-sm md:text-base mb-3 leading-snug">{tagline}</p>
        )}
        <h1 className={headlineClass}>{headline}</h1>
        <p className="text-text2 text-lg max-w-2xl mx-auto leading-relaxed font-lang-picker">{description}</p>
      </div>
      <div className="relative z-10 max-w-xs mx-auto px-4">
        <div className="tricolor-bar" />
      </div>
    </section>
  );
}
