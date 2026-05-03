'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';

const ElectionAssistant = dynamic(() => import('@/components/ElectionAssistant'), {
  ssr: false,
});
const LanguageCornerSelector = dynamic(
  () => import('@/components/LanguageCornerSelector'),
  { ssr: false }
);

const NAV_HREFS = ['/', '/voter-registration', '/future-force-avr', '/elections', '/timeline', '/quiz', '/faq', '/glossary'] as const;
const NAV_KEYS = ['home', 'register', 'avr', 'elections', 'timeline', 'quiz', 'faq', 'glossary'] as const;

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, i18nLoading } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = useMemo(
    () =>
      NAV_HREFS.map((href, i) => ({
        href,
        label: t(`nav.${NAV_KEYS[i]}`),
      })),
    [t]
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-md focus:bg-cream focus:px-3 focus:py-2 focus:text-sm focus:text-navy ui-focus"
      >
        Skip to main content
      </a>
      {i18nLoading && (
        <div
          className="fixed top-16 left-1/2 z-[120] -translate-x-1/2 rounded-full border border-border bg-cream px-4 py-2 text-xs font-medium text-navy shadow-md font-lang-picker"
          role="status"
          aria-live="polite"
        >
          {t('lang.translating')}
        </div>
      )}

      <nav
        className={`fixed top-0 left-0 right-0 z-50 nav-paper transition-shadow duration-300 ${
          isScrolled ? 'shadow-sm shadow-stone-900/5' : ''
        }`}
      >
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${mobileMenuOpen ? 'pb-0' : ''}`}>
          <div className="flex items-center justify-between h-14">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-9 h-9 rounded-md border border-border bg-cream flex items-center justify-center group-hover:border-saffron/40 transition-colors">
                <span className="font-devanagari text-saffron text-lg font-semibold leading-none">अ</span>
              </div>
              <span className="text-navy font-serif text-lg sm:text-xl font-semibold tracking-tight font-lang-picker">
                {t('footer.brand')}
                <span className="font-devanagari text-text3 font-normal text-base hidden sm:inline">
                  {' '}
                  लोकतंत्र
                </span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1 flex-wrap justify-end flex-1 min-w-0">
              {navLinks.map((link) => {
                const active =
                  link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`px-2.5 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors font-lang-picker ${
                      active
                        ? 'text-navy bg-cream-warm border border-border-lt'
                        : 'text-text2 hover:text-navy hover:bg-cream-warm/80'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-navy rounded-md hover:bg-cream-warm -mr-2"
                aria-label={t('nav.menuToggle')}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="tricolor-bar opacity-90" />

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-cream-warm">
            <div className="px-4 py-3 space-y-0.5 max-h-[70vh] overflow-y-auto">
              {navLinks.map((link) => {
                const active =
                  link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`block px-3 py-2.5 rounded-md text-base font-medium font-lang-picker ${
                      active ? 'text-navy bg-cream border border-border-lt' : 'text-text2 hover:text-navy hover:bg-cream'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      <main id="main-content">{children}</main>

      <footer className="bg-navy text-cream/45 py-12 mt-20 border-t border-navy-mid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-cream/95 mb-4 font-lang-picker">
                {t('footer.brand')} <span className="font-devanagari font-normal text-cream/60">लोकतंत्र</span>
              </h3>
              <p className="text-sm leading-relaxed font-lang-picker">{t('footer.blurb')}</p>
            </div>
            <div>
              <h4 className="font-semibold text-cream/90 mb-4 text-sm uppercase tracking-wider font-lang-picker">
                {t('footer.linksHeading')}
              </h4>
              <ul className="space-y-2 text-sm font-lang-picker">
                <li>
                  <Link href="/voter-registration" className="hover:text-cream transition-colors">
                    {t('footer.register')}
                  </Link>
                </li>
                <li>
                  <Link href="/future-force-avr" className="hover:text-cream transition-colors">
                    {t('footer.avr')}
                  </Link>
                </li>
                <li>
                  <Link href="/elections" className="hover:text-cream transition-colors">
                    {t('footer.elections')}
                  </Link>
                </li>
                <li>
                  <Link href="/timeline" className="hover:text-cream transition-colors">
                    {t('footer.timeline')}
                  </Link>
                </li>
                <li>
                  <Link href="/quiz" className="hover:text-cream transition-colors">
                    {t('footer.quiz')}
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-cream transition-colors">
                    {t('footer.faq')}
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className="hover:text-cream transition-colors">
                    {t('footer.glossary')}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-cream/10 mt-8 pt-8 text-sm text-center text-cream/40 font-lang-picker">
            <p>{t('footer.disclaimer1')}</p>
            <p className="mt-2 text-cream/25">{t('footer.disclaimer2')}</p>
          </div>
        </div>
      </footer>

      <LanguageCornerSelector />
      <ElectionAssistant />
    </>
  );
}

export default function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ShellInner>{children}</ShellInner>
    </LanguageProvider>
  );
}
