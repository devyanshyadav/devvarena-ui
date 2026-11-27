import { readFileSync } from 'node:fs';
import { createMDX } from 'fumadocs-mdx/next';

const registry = JSON.parse(readFileSync(new URL('./registry.json', import.meta.url), 'utf8'));

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  experimental: {
    agentUpgrade: 'security',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/dblq1ue8e/**',
      },
    ],
  },
  outputFileTracingIncludes: {
    '/docs/[[...slug]]': [
      './src/components/library/**/examples/**/*.tsx',
      './src/components/library/recipes/**/*.tsx',
    ],
    '/source/[name]': registry.items.flatMap((item) =>
      (item.files ?? []).map((file) => `./${file}`),
    ),
    '/api/r/[name]': registry.items.flatMap((item) =>
      (item.files ?? []).map((file) => `./${file}`),
    ),
  },
};

export default withMDX(config);
