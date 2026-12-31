import * as Sentry from '@sentry/nextjs';
import { NEXT_PUBLIC_SENTRY_DSN, NEXT_PUBLIC_SENTRY_IS_ENABLED } from '@/shared/envs';

export function register() {
  if (!NEXT_PUBLIC_SENTRY_IS_ENABLED || !NEXT_PUBLIC_SENTRY_DSN) {
    return;
  }

  // Servidor Node e Edge usam a mesma configuração.
  Sentry.init({
    dsn: NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.2,
  });
}

export const onRequestError = Sentry.captureRequestError;
