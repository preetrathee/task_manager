import { apiFetch } from "./client";
import { ApiResponse } from "./types";

export type Workspace = {
  id?: string;
  _id?: string;
  name: string;
  slug: string;
  owner_id: string;
};

export const fetchWorkspaces = async () => apiFetch<ApiResponse<Workspace[]>>("/workspaces");
