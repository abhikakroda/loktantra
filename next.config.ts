import type { NextConfig } from 'next';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Absolute app root for Turbopack. If another `package-lock.json` exists higher
 * on your machine (e.g. in your home directory), Next may otherwise infer the
 * wrong root — breaking dev server, HMR, and editor live preview.
 */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
