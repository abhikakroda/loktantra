'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

type ChatRole = 'user' | 'assistant';

interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

function id() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function ElectionAssistant() {
  const { t, lang } = useLanguage();
  const suggestions = useMemo(
    () => [0, 1, 2, 3].map((i) => t(`assistant.s${i}`)),
    [t]
  );
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [streamingText, setStreamingText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText, scrollToBottom]);

  const sendMessages = useCallback(async (nextMessages: ChatMessage[]) => {
    setError(null);
    setIsSending(true);
    setStreamingText('');

    const res = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        responseLang: lang,
        messages: nextMessages.map(({ role, content }) => ({ role, content })),
      }),
    });

    if (!res.ok) {
      let detail = res.statusText;
      try {
        const data = (await res.json()) as { error?: string };
        if (data.error) detail = data.error;
      } catch {
        /* ignore */
      }
      setError(detail);
      setIsSending(false);
      setStreamingText('');
      return;
    }

    if (!res.body) {
      setError(t('assistant.noBody'));
      setIsSending(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let accumulated = '';

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setStreamingText(accumulated);
      }
      const finalChunk = decoder.decode();
      if (finalChunk) {
        accumulated += finalChunk;
        setStreamingText(accumulated);
      }

      setMessages((prev) => [
        ...prev,
        { id: id(), role: 'assistant', content: accumulated },
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to read response');
    } finally {
      setStreamingText('');
      setIsSending(false);
    }
  }, [lang, t]);

  const handleSend = async (text?: string) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = { id: id(), role: 'user', content: trimmed };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput('');
    await sendMessages(next);
  };

  const showWelcome = messages.length === 0 && !isSending && !streamingText;

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-sans">
      <div
        id="election-assistant-panel"
        className={`absolute bottom-16 right-0 w-[min(100vw-2rem,22rem)] sm:w-96 overflow-hidden rounded-lg border border-border bg-white shadow-xl transition-all duration-300 ${
          isOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="bg-navy">
          <div className="flex items-center gap-3 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-cream/15 bg-navy-mid">
            <svg
              className="w-5 h-5 text-cream/90"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-cream/95 font-lang-picker">{t('assistant.title')}</h2>
            <p className="text-cream/50 text-xs leading-snug font-lang-picker">{t('assistant.subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="ui-focus flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-cream/10 transition-colors hover:bg-cream/15"
            aria-label={t('assistant.close')}
          >
            <svg className="w-4 h-4 text-cream/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          </div>
          <div className="spectrum-bar opacity-90" aria-hidden />
        </div>

        <div
          ref={scrollRef}
          className="p-3 max-h-[min(22rem,50vh)] overflow-y-auto bg-cream-warm/80"
        >
          {showWelcome && (
            <p className="text-sm text-text2 mb-3 font-lang-picker">{t('assistant.welcome')}</p>
          )}

          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
                    m.role === 'user'
                      ? 'bg-navy text-cream rounded-br-md'
                      : 'bg-white border border-border-lt text-text shadow-sm rounded-bl-md'
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words leading-relaxed">{m.content}</p>
                </div>
              </div>
            ))}

            {(isSending || streamingText) && (
              <div className="flex justify-start">
                <div className="max-w-[90%] rounded-2xl rounded-bl-md px-3 py-2 text-sm bg-white border border-border-lt text-text shadow-sm">
                  {streamingText ? (
                    <p className="whitespace-pre-wrap break-words leading-relaxed">{streamingText}</p>
                  ) : (
                    <span className="inline-flex gap-1 text-text3">
                      <span className="animate-pulse font-lang-picker">{t('assistant.thinking')}</span>
                      <span className="inline-flex gap-0.5 pt-1">
                        <span className="w-1 h-1 rounded-full bg-text3 animate-bounce [animation-delay:0ms]" />
                        <span className="w-1 h-1 rounded-full bg-text3 animate-bounce [animation-delay:150ms]" />
                        <span className="w-1 h-1 rounded-full bg-text3 animate-bounce [animation-delay:300ms]" />
                      </span>
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {error && (
            <div
              className="mt-3 p-3 rounded-lg bg-red-50 border border-red-100 text-red-900 text-xs leading-relaxed"
              role="alert"
            >
              {error}
            </div>
          )}

          {showWelcome && (
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  disabled={isSending}
                  className="ui-focus rounded-md border border-border bg-cream-warm px-3 py-1.5 text-left text-xs text-navy transition-colors hover:border-navy/20 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-3 border-t border-border-lt bg-white flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void handleSend();
              }
            }}
            placeholder={t('assistant.placeholder')}
            disabled={isSending}
            className="min-h-[40px] flex-1 min-w-0 rounded-md border border-border px-4 py-2 text-sm outline-none focus:border-navy/25 focus-visible:ring-2 focus-visible:ring-navy/15 disabled:bg-cream"
            aria-label={t('assistant.placeholder')}
          />
          <button
            type="button"
            onClick={() => void handleSend()}
            disabled={isSending || !input.trim()}
            className="ui-focus flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy transition-colors hover:bg-navy-mid disabled:pointer-events-none disabled:opacity-40"
            aria-label={t('assistant.send')}
          >
            <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`ui-focus flex h-14 w-14 items-center justify-center rounded-full border border-navy-mid bg-navy shadow-md shadow-stone-900/15 transition-colors hover:bg-navy-mid ${
          isOpen ? 'ring-2 ring-cream/30 ring-offset-2 ring-offset-cream' : ''
        }`}
        aria-expanded={isOpen}
        aria-controls="election-assistant-panel"
        aria-label={isOpen ? t('assistant.closeFab') : t('assistant.open')}
      >
        <svg className="w-7 h-7 text-cream/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      </button>
    </div>
  );
}
