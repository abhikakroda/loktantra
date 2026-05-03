'use client';

import { useId } from 'react';

/**
 * Decorative gateway arch + soft rings — Sarvam-adjacent motif (atmosphere, not their logo).
 */
export default function GatewayMotif({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const strokeId = `gw-stroke-${uid}`;
  const softId = `gw-soft-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 520 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={strokeId} x1="0" y1="0" x2="520" y2="0">
          <stop stopColor="#2d4f7c" />
          <stop offset="0.45" stopColor="#8fa3b8" />
          <stop offset="0.72" stopColor="#d4a574" />
          <stop offset="1" stopColor="#b8572f" />
        </linearGradient>
        <linearGradient id={softId} x1="260" y1="0" x2="260" y2="320">
          <stop stopColor="#2d4f7c" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#c9a888" stopOpacity="0.08" />
          <stop offset="1" stopColor="#b8572f" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <g opacity="0.55">
        <ellipse
          cx="260"
          cy="268"
          rx="220"
          ry="8"
          stroke={`url(#${strokeId})`}
          strokeWidth="0.75"
          opacity="0.25"
        />
        <path
          d="M 72 268 A 188 188 0 0 1 448 268"
          stroke={`url(#${strokeId})`}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M 120 268 A 140 140 0 0 1 400 268"
          stroke={`url(#${strokeId})`}
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.28"
        />
        <path
          d="M 168 268 A 92 92 0 0 1 352 268"
          stroke={`url(#${strokeId})`}
          strokeWidth="0.75"
          strokeLinecap="round"
          opacity="0.22"
        />
      </g>
      <path
        d="M 48 272 Q 260 48 472 272"
        stroke={`url(#${strokeId})`}
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M 48 272 Q 260 48 472 272"
        stroke={`url(#${softId})`}
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}
