import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
  type AxiosError,
} from 'axios';

// ── Auth handlers (wired once at app startup via configureHttpAuth) ──────────

type AuthHandlers = {
  getToken: () => string | null;
  refreshTokens: () => Promise<string | null>;
  onLogout: () => void;
};

let authHandlers: AuthHandlers | null = null;

export function configureHttpAuth(handlers: AuthHandlers) {
  authHandlers = handlers;
}

// ── Axios instance ───────────────────────────────────────────────────────────

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15_000,
});

// ── Request interceptor — inject access token ────────────────────────────────

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = authHandlers?.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Token-refresh queue ──────────────────────────────────────────────────────
// When multiple requests fail with 401 simultaneously, only ONE refresh fires.
// All others wait in the queue and get retried with the new token.

type QueueEntry = { resolve: (token: string) => void; reject: (err: unknown) => void };

let isRefreshing = false;
let failedQueue: QueueEntry[] = [];

function drainQueue(error: unknown, token?: string) {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token!)));
  failedQueue = [];
}

// ── Response interceptor — 401 → refresh → retry ────────────────────────────

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined;

    if (!original || error.response?.status !== 401 || original._retry || !authHandlers) {
      return Promise.reject(error);
    }

    // Another refresh already in-flight — queue this request
    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((token) => {
        original.headers.Authorization = `Bearer ${token}`;
        return axiosInstance(original);
      });
    }

    original._retry = true;
    isRefreshing = true;

    try {
      const newToken = await authHandlers.refreshTokens();
      if (!newToken) throw new Error('Refresh failed');

      drainQueue(null, newToken);
      original.headers.Authorization = `Bearer ${newToken}`;
      return axiosInstance(original);
    } catch (err) {
      drainQueue(err);
      authHandlers.onLogout();
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  },
);

// ── http wrapper — returns response.data directly (no .data needed) ──────────

export const http = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    axiosInstance.get<T>(url, config).then((r) => r.data),

  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.post<T>(url, data, config).then((r) => r.data),

  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.put<T>(url, data, config).then((r) => r.data),

  patch: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.patch<T>(url, data, config).then((r) => r.data),

  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    axiosInstance.delete<T>(url, config).then((r) => r.data),
};
