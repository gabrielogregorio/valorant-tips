import * as Sentry from '@sentry/nextjs';
import { authCookieName } from '@/shared/constants/cookies';
import { API_INTERNAL_HOST, NEXT_PUBLIC_API_HOST } from '@/shared/envs';
import { ApiError } from '@/shared/services/ApiError';

export class HttpError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public body: unknown,
  ) {
    super(`HTTP Error ${status}: ${statusText}`);
    this.name = 'HttpError';
  }
}

type MiddlewareRequest = (config: RequestInit) => RequestInit | Promise<RequestInit>;
type MiddlewareResponse = (response: Response) => Response | Promise<Response>;

const serializeBody = (body: unknown): BodyInit | undefined => {
  if (body instanceof FormData) {
    return body;
  }

  return body === undefined ? undefined : JSON.stringify(body);
};

class HttpClientFetch {
  private baseURL: string;
  private requestInterceptors: MiddlewareRequest[] = [];
  private responseInterceptors: MiddlewareResponse[] = [];

  constructor(baseURL: string) {
    this.baseURL = baseURL;

    // Default response interceptor for ApiError transformation
    this.middlewareResponse(async (response) => {
      if (!response.ok) {
        const errorData = await response
          .clone()
          .json()
          .catch(() => ({}));
        const message = errorData?.message;
        const error = errorData?.error;

        if (typeof message === 'string' && typeof error === 'string') {
          throw new ApiError(message, error, response.status);
        }
      }
      return response;
    });
  }

  public middlewareRequest(interceptor: MiddlewareRequest) {
    this.requestInterceptors.push(interceptor);
  }

  public middlewareResponse(interceptor: MiddlewareResponse) {
    this.responseInterceptors.push(interceptor);
  }

  private async getAuthToken(): Promise<string | undefined> {
    if (typeof window === 'undefined') {
      // Server Component
      try {
        const { cookies } = await import('next/headers');
        const cookieStore = await cookies();

        return cookieStore.get(authCookieName)?.value;
      } catch (error) {
        // Erros internos do Next (ex.: "esta página é dinâmica") precisam subir, senão a página
        // vira estática e o build passa a chamar a API.
        const { unstable_rethrow: rethrowNextInternalError } = await import('next/navigation');
        rethrowNextInternalError(error);

        return undefined;
      }
    } else {
      // Client Component
      const { ClientCookies } = await import('./clientCookies');
      return ClientCookies.getCookie(authCookieName);
    }
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<{ data: T }> {
    return await Sentry.withScope(async (scope) => {
      // Content-Type só quando há corpo JSON: em GET ele forçaria um preflight de CORS a cada requisição.
      const hasJsonBody = typeof options.body === 'string';
      const config: RequestInit = {
        ...options,
        headers: {
          ...(hasJsonBody ? { 'Content-Type': 'application/json' } : {}),
          ...options.headers,
        },
      };

      // Inject Token
      const token = await this.getAuthToken();
      if (token) {
        config.headers = {
          ...config.headers,
          authorization: `Bearer ${token}`,
        };
      }

      let finalConfig = config;
      // Run Request Interceptors
      for (const interceptor of this.requestInterceptors) {
        finalConfig = await interceptor(finalConfig);
      }

      const baseURL = typeof window === 'undefined' ? API_INTERNAL_HOST : this.baseURL;
      const url = path.startsWith('http') ? path : `${baseURL}${path}`;

      scope.setTag('component', 'HttpClientFetch');
      scope.setTag('url', url);
      scope.setTag('method', finalConfig.method || 'GET');

      try {
        let response = await fetch(url, finalConfig);

        // Run Response Interceptors
        for (const interceptor of this.responseInterceptors) {
          response = await interceptor(response);
        }

        if (!response.ok) {
          const errorBody = await response.json().catch(() => ({}));
          throw new HttpError(response.status, response.statusText, errorBody);
        }

        const data = await response.json();
        return { data };
      } catch (error) {
        // 4xx é resposta esperada (login errado, validação, 401): não polui o Sentry.
        const status = error instanceof ApiError || error instanceof HttpError ? error.status : 0;
        if (status === 0 || status >= 500) {
          Sentry.captureException(error, {
            extra: { path, status, body: error instanceof HttpError ? error.body : undefined },
          });
        }
        throw error;
      }
    });
  }

  public async get<T>(path: string, options?: RequestInit) {
    return this.request<T>(path, { ...options, method: 'GET' });
  }

  public async post<T>(path: string, body?: unknown, options?: RequestInit) {
    return this.request<T>(path, {
      ...options,
      method: 'POST',
      body: serializeBody(body),
    });
  }

  public async put<T>(path: string, body?: unknown, options?: RequestInit) {
    return this.request<T>(path, {
      ...options,
      method: 'PUT',
      body: serializeBody(body),
    });
  }

  public async patch<T>(path: string, body?: unknown, options?: RequestInit) {
    return this.request<T>(path, {
      ...options,
      method: 'PATCH',
      body: serializeBody(body),
    });
  }

  public async delete<T>(path: string, options?: RequestInit) {
    return this.request<T>(path, { ...options, method: 'DELETE' });
  }
}

export const api = new HttpClientFetch(NEXT_PUBLIC_API_HOST);
