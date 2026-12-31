const processInvalidCharsInEnvs = (env = ''): string =>
  env
    ?.toString()
    .replace(/[\n\r]/g, '')
    .trim() || '';

export const NEXT_PUBLIC_API_HOST = processInvalidCharsInEnvs(process.env.NEXT_PUBLIC_API_HOST);
export const NEXT_PUBLIC_MODE_RUN = processInvalidCharsInEnvs(process.env.NEXT_PUBLIC_MODE_RUN);
export const SENTRY_TOKEN = processInvalidCharsInEnvs(process.env.SENTRY_TOKEN);
export const NEXT_PUBLIC_SENTRY_IS_ENABLED = process.env.NEXT_PUBLIC_SENTRY_IS_ENABLED === 'true';
export const NEXT_PUBLIC_SENTRY_DSN = processInvalidCharsInEnvs(process.env.NEXT_PUBLIC_SENTRY_DSN);
export const NEXT_PUBLIC_APP_VERSION = processInvalidCharsInEnvs(process.env.NEXT_PUBLIC_APP_VERSION) || '0.0.0';
// Só no servidor (SSR, proxy): dentro do Docker a API não está em localhost. Sem valor, usa o NEXT_PUBLIC_API_HOST.
export const API_INTERNAL_HOST = processInvalidCharsInEnvs(process.env.API_INTERNAL_HOST) || NEXT_PUBLIC_API_HOST;
// Definido pelo próprio Next em cada runtime do servidor ('nodejs' ou 'edge').
export const IS_NODE_RUNTIME = process.env.NEXT_RUNTIME === 'nodejs';
