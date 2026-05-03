'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QUIZ_QUESTIONS } from '@/lib/constants';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

export default function QuizPage() {
  const { t } = useLanguage();
  const [quizState, setQuizState] = useState({
    current: 0,
    score: 0,
    selected: null as number | null,
    showResult: false,
    showExplanation: false,
  });

  const handleAnswer = (index: number) => {
    if (quizState.selected !== null) return;
    setQuizState((prev) => ({
      ...prev,
      selected: index,
      showExplanation: true,
      score: index === QUIZ_QUESTIONS[prev.current].correct ? prev.score + 1 : prev.score,
    }));
  };

  const nextQuestion = () => {
    if (quizState.current < QUIZ_QUESTIONS.length - 1) {
      setQuizState((prev) => ({
        ...prev,
        current: prev.current + 1,
        selected: null,
        showExplanation: false,
      }));
    } else {
      setQuizState((prev) => ({ ...prev, showResult: true }));
    }
  };

  const restartQuiz = () => {
    setQuizState({
      current: 0,
      score: 0,
      selected: null,
      showResult: false,
      showExplanation: false,
    });
  };

  const i = quizState.current;
  const currentQuestion = QUIZ_QUESTIONS[i];

  return (
    <div className="min-h-screen pt-20">
      <PageHero headline={t('quiz.heroBig')} tagline={t('quiz.heroSmall')} description={t('quiz.heroDesc')} />

      <section className="section-padding bg-cream-warm">
        <div className="max-w-2xl mx-auto px-4">
          {!quizState.showResult ? (
            <div className="bg-white rounded-md border border-border-lt overflow-hidden shadow-sm">
              <div className="flex justify-between items-center p-5 border-b border-border-lt bg-cream">
                <div>
                  <span className="text-sm text-text3 font-lang-picker">{t('quiz.labelQuestion')}</span>
                  <div className="font-semibold text-navy font-lang-picker">
                    {t('quiz.progress')
                      .replace('{cur}', String(quizState.current + 1))
                      .replace('{tot}', String(QUIZ_QUESTIONS.length))}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm text-text3 font-lang-picker">{t('quiz.labelScore')}</span>
                  <div className="font-semibold text-navy">{quizState.score}</div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-semibold text-navy mb-6 font-lang-picker">{t(`quiz.${i}.q`)}</h2>

                <div className="space-y-3">
                  {currentQuestion.options.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleAnswer(index)}
                      disabled={quizState.selected !== null}
                      className={`w-full text-left p-4 rounded-md border transition-all flex items-center gap-3 font-lang-picker ${
                        quizState.selected !== null
                          ? index === currentQuestion.correct
                            ? 'border-green/50 bg-green-pale text-green-deep'
                            : quizState.selected === index
                              ? 'border-red-400/60 bg-red-50/80 text-red-900'
                              : 'border-border-lt opacity-50'
                          : 'border-border-lt hover:border-navy/15 hover:bg-cream-warm'
                      }`}
                    >
                      <span
                        className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm ${
                          quizState.selected !== null && index === currentQuestion.correct
                            ? 'bg-navy text-cream'
                            : quizState.selected === index && index !== currentQuestion.correct
                              ? 'bg-red-800 text-cream'
                              : 'bg-cream-warm text-text3'
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                      {t(`quiz.${i}.opt.${index}`)}
                    </button>
                  ))}
                </div>

                {quizState.showExplanation && (
                  <div className="mt-6 p-4 bg-cream-warm rounded-md border-l-2 border-navy/20">
                    <h4 className="font-semibold text-navy mb-2 font-lang-picker">{t('quiz.explanation')}</h4>
                    <p className="text-text2 text-sm font-lang-picker">{t(`quiz.${i}.exp`)}</p>
                  </div>
                )}
              </div>

              <div className="p-5 border-t border-border-lt bg-cream flex justify-end">
                <button
                  type="button"
                  onClick={nextQuestion}
                  disabled={!quizState.showExplanation}
                  className="px-6 py-3 bg-navy text-cream text-sm font-semibold rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-navy-mid transition-colors font-lang-picker"
                >
                  {quizState.current < QUIZ_QUESTIONS.length - 1 ? t('quiz.next') : t('quiz.results')}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-md border border-border-lt shadow-sm p-8 text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-md border border-border bg-cream-warm flex items-center justify-center">
                <span className="text-5xl">
                  {quizState.score >= 5 ? '🏆' : quizState.score >= 3 ? '👍' : '📚'}
                </span>
              </div>

              <h2 className="font-serif text-3xl font-bold text-navy mb-4 font-lang-picker">{t('quiz.doneTitle')}</h2>

              <div className="text-6xl font-serif font-semibold text-navy mb-2">{quizState.score}</div>
              <p className="text-text2 mb-6 font-lang-picker">
                {t('quiz.scoreLine')
                  .replace('{score}', String(quizState.score))
                  .replace('{total}', String(QUIZ_QUESTIONS.length))}
              </p>

              <div className="bg-cream rounded-xl p-4 mb-6">
                <p className="text-text2 text-sm font-lang-picker">
                  {quizState.score >= 5
                    ? t('quiz.feedbackHigh')
                    : quizState.score >= 3
                      ? t('quiz.feedbackMid')
                      : t('quiz.feedbackLow')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="px-6 py-3 bg-navy text-cream text-sm font-semibold rounded-md hover:bg-navy-mid transition-colors font-lang-picker"
                >
                  {t('quiz.tryAgain')}
                </button>
                <Link
                  href="/"
                  className="px-6 py-3 border border-border text-text2 text-sm font-semibold rounded-md hover:border-navy/20 transition-colors font-lang-picker"
                >
                  {t('quiz.home')}
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
