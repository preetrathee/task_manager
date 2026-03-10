import { apiFetch, apiFetchForm, tokenStore } from "./client";
import { ApiResponse } from "./types";
import { User } from "../types/user";

export type TokenResponse = {
  access_token: string;
  refresh_token: string;
  token_type: string;
};

type UserDto = User & { _id?: string };

const normalizeUser = (user: UserDto): User => ({
  id: user.id ?? user._id ?? "",
  email: user.email,
  username: user.username,
  name: user.name,
  avatar_url: user.avatar_url ?? null,
  is_active: user.is_active,
});

export const login = async (identifier: string, password: string) => {
  const body = new URLSearchParams();
  body.set("username", identifier);
  body.set("password", password);
  return apiFetchForm<TokenResponse>("/auth/login", body);
};

export const register = async (payload: {
  name: string;
  email: string;
  username: string;
  password: string;
}) => apiFetch<ApiResponse<UserDto>>("/auth/register", { method: "POST", body: JSON.stringify(payload) });

export const fetchMe = async () => {
  const response = await apiFetch<ApiResponse<UserDto>>("/auth/me");
  return { ...response, data: normalizeUser(response.data) };
};

export const storeTokens = (tokens: TokenResponse) => {
  tokenStore.setTokens({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token });
};

export const clearTokens = () => tokenStore.clearTokens();
