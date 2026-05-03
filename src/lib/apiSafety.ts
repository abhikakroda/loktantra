type RateLimitState = {
  count: number;
  resetAt: number;
};

const WINDOW_MS_MINUTE = 60_000;

export function getClientIp(request: Request): string {
  const xForwardedFor = request.headers.get('x-forwarded-for');
  if (xForwardedFor) {
    return xForwardedFor.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export function applyRateLimit(
  bucket: Map<string, RateLimitState>,
  key: string,
  maxRequests: number,
  windowMs: number = WINDOW_MS_MINUTE
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const current = bucket.get(key);

  if (!current || current.resetAt <= now) {
    const next: RateLimitState = { count: 1, resetAt: now + windowMs };
    bucket.set(key, next);
    return { allowed: true, remaining: maxRequests - 1, resetAt: next.resetAt };
  }

  if (current.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - current.count),
    resetAt: current.resetAt,
  };
}

export function ensureJsonRequest(request: Request): boolean {
  const contentType = request.headers.get('content-type') || '';
  return contentType.toLowerCase().includes('application/json');
}

export function sanitizeUpstreamError(error: unknown): string {
  const base = error instanceof Error ? error.message : 'Unknown upstream error';
  // Avoid echoing potential tokens/keys in error surfaces.
  return base.replace(/(api[_-]?key|token|secret)\s*[:=]\s*[\w-]+/gi, '$1=[redacted]');
}

export function isValidLanguageCode(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z]{2,3}(-[a-z0-9]{2,8})?$/i.test(value);
}

export function noStoreHeaders(extra?: Record<string, string>): Record<string, string> {
  return {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...(extra || {}),
  };
}
