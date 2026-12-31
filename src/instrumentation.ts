import * as Sentry from '@sentry/nextjs';
import { IS_NODE_RUNTIME, NEXT_PUBLIC_SENTRY_DSN, NEXT_PUBLIC_SENTRY_IS_ENABLED } from '@/shared/envs';

export function register() {
  if (!NEXT_PUBLIC_SENTRY_IS_ENABLED || !NEXT_PUBLIC_SENTRY_DSN) {
    return;
  }

  // Servidor Node e Edge usam a mesma configuração.
  Sentry.init({
    dsn: NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.2,
    // Repassa ao Sentry os eventos que o navegador manda pelo próprio site (bloqueadores de anúncio não barram).
    integrations: IS_NODE_RUNTIME ? [Sentry.serveTunnelIntegration()] : [],
  });
}

export const onRequestError = Sentry.captureRequestError;
