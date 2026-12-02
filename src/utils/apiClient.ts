let inMemoryToken: string | null = null;

export type ApiErrorListener = (event: {
  status: number;
  code?: string;
  error?: string;
}) => void;

let errorListener: ApiErrorListener | null = null;

export function setAuthToken(token: string | null): void {
  inMemoryToken = token;
}

export function getAuthToken(): string | null {
  return inMemoryToken;
}

export function setApiErrorListener(listener: ApiErrorListener | null): void {
  errorListener = listener;
}

export async function apiFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  if (inMemoryToken && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${inMemoryToken}`);
  }

  const response = await fetch(input, {
    ...init,
    headers,
  });

  if (response.status === 401 || response.status === 403) {
    try {
      const cloned = response.clone();
      const body = (await cloned.json()) as { code?: string; error?: string };
      if (errorListener && (response.status === 401 || body?.code === 'PAID_FEATURE' || body?.code === 'TRIAL_EXPIRED')) {
        errorListener({
          status: response.status,
          code: body?.code,
          error: body?.error,
        });
      }
    } catch {
      if (errorListener && response.status === 401) {
        errorListener({ status: 401, code: 'UNAUTHORIZED' });
      }
    }
  }

  return response;
}
