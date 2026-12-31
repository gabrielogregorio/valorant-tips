import * as Sentry from '@sentry/nextjs';
import { NEXT_PUBLIC_SENTRY_DSN, NEXT_PUBLIC_SENTRY_IS_ENABLED } from '@/shared/envs';

if (NEXT_PUBLIC_SENTRY_IS_ENABLED && NEXT_PUBLIC_SENTRY_DSN) {
  Sentry.init({
    dsn: NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.2,
    tunnel: true,
    replaysOnErrorSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    integrations: [Sentry.replayIntegration()],
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
