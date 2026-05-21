const AUTH_BASE = 'https://dummyjson.com/auth';

type LoginPayload = {
  username: string;
  password: string;
};

export type DummyLoginResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
};

export type DummyMeResponse = Omit<DummyLoginResponse, 'accessToken' | 'refreshToken'>;

type RefreshResponse = {
  accessToken: string;
  refreshToken: string;
};

async function authPost<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}

export const authApi = {
  login: (payload: LoginPayload) =>
    authPost<DummyLoginResponse>(`${AUTH_BASE}/login`, {
      ...payload,
      expiresInMins: 60,
    }),

  me: (accessToken: string) =>
    fetch(`${AUTH_BASE}/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }).then((r) => {
      if (!r.ok) throw new Error('Unauthorized');
      return r.json() as Promise<DummyMeResponse>;
    }),

  refresh: (refreshToken: string) =>
    authPost<RefreshResponse>(`${AUTH_BASE}/refresh`, {
      refreshToken,
      expiresInMins: 60,
    }),
};
