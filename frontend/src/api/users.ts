import { apiFetch } from "./client";
import { ApiResponse } from "./types";

export type UserDto = {
  id?: string;
  _id?: string;
  email: string;
  username: string;
  name: string;
};

export const fetchUsers = async () => apiFetch<ApiResponse<UserDto[]>>("/users");
