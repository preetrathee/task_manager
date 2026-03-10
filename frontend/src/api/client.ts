export type ApiError = {
  status: number;
  message: string;
};

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";

const getTokens = () => {
  const raw = localStorage.getItem("proofhub.tokens");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { accessToken: string; refreshToken: string };
  } catch {
    return null;
  }
};

const setTokens = (tokens: { accessToken: string; refreshToken: string }) => {
  localStorage.setItem("proofhub.tokens", JSON.stringify(tokens));
};

const clearTokens = () => {
  localStorage.removeItem("proofhub.tokens");
};

export const apiFetch = async <T>(
  path: string,
  options: RequestInit & { retryOnAuth?: boolean } = {}
): Promise<T> => {
  const tokens = getTokens();
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (tokens?.accessToken) {
    headers.set("Authorization", `Bearer ${tokens.accessToken}`);
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (response.status === 401 && options.retryOnAuth !== false && tokens?.refreshToken) {
    const refreshed = await refreshTokens(tokens.refreshToken);
    if (refreshed) {
      return apiFetch(path, { ...options, retryOnAuth: false });
    }
  }

  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = await response.json();
      message = data.detail || data.message || message;
    } catch {
      message = response.statusText || message;
    }
    throw { status: response.status, message } as ApiError;
  }

  return response.json() as Promise<T>;
};

export const apiFetchForm = async <T>(path: string, body: URLSearchParams): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = await response.json();
      message = data.detail || data.message || message;
    } catch {
      message = response.statusText || message;
    }
    throw { status: response.status, message } as ApiError;
  }

  return response.json() as Promise<T>;
};

const refreshTokens = async (refreshToken: string) => {
  try {
    const data = await apiFetch<{ access_token: string; refresh_token: string }>("/auth/refresh", {
      method: "POST",
      body: JSON.stringify({ refresh_token: refreshToken }),
      retryOnAuth: false,
    });
    setTokens({ accessToken: data.access_token, refreshToken: data.refresh_token });
    return true;
  } catch {
    clearTokens();
    return false;
  }
};

export const tokenStore = { getTokens, setTokens, clearTokens };
