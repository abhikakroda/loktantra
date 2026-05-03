import { describe, expect, it } from 'vitest';
import {
  applyRateLimit,
  isValidLanguageCode,
  sanitizeUpstreamError,
} from '@/lib/apiSafety';

describe('apiSafety', () => {
  it('validates language codes safely', () => {
    expect(isValidLanguageCode('en')).toBe(true);
    expect(isValidLanguageCode('hi')).toBe(true);
    expect(isValidLanguageCode('pt-BR')).toBe(true);
    expect(isValidLanguageCode('')).toBe(false);
    expect(isValidLanguageCode('english')).toBe(false);
    expect(isValidLanguageCode('../../etc')).toBe(false);
  });

  it('enforces rate limiting by key and window', () => {
    const bucket = new Map<string, { count: number; resetAt: number }>();
    const key = 'assistant:127.0.0.1';

    const a = applyRateLimit(bucket, key, 2, 5000);
    const b = applyRateLimit(bucket, key, 2, 5000);
    const c = applyRateLimit(bucket, key, 2, 5000);

    expect(a.allowed).toBe(true);
    expect(b.allowed).toBe(true);
    expect(c.allowed).toBe(false);
  });

  it('redacts sensitive tokens from upstream errors', () => {
    const input = new Error('api_key=abc123 token:xyz secret=9999');
    const out = sanitizeUpstreamError(input);
    expect(out).not.toContain('abc123');
    expect(out).not.toContain('xyz');
    expect(out).not.toContain('9999');
    expect(out).toContain('[redacted]');
  });
});
