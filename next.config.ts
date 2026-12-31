import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs/config';

const nextConfig: NextConfig = {
  // O next dev não escreve no AGENTS.md: as regras do projeto são mantidas à mão.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  env: {
    // pnpm expõe a versão do package.json para os scripts; vira NEXT_PUBLIC_APP_VERSION no bundle.
    NEXT_PUBLIC_APP_VERSION: process.env.npm_package_version ?? '0.0.0',
  },
  images: {
    remotePatterns: [
      new URL('https://cdn.pixabay.com/**'),
      new URL('https://res.cloudinary.com/**'),
      new URL('http://localhost:3333/**'),
      new URL('http://127.0.0.1:3333/**'),
    ],
  },
};

export default withSentryConfig(nextConfig, {
  // Sentry Build/CLI options
  org: 'valorant-tips',
  project: 'javascript-nextjs',
  silent: !process.env.CI,

  // Sentry SDK options
  widenClientFileUpload: true,
  tunnelRoute: '/monitoring',
});
