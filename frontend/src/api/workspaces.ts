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

export type WorkspaceCreate = {
  name: string;
  slug: string;
};

export const createWorkspace = async (payload: WorkspaceCreate) =>
  apiFetch<ApiResponse<Workspace>>("/workspaces", { method: "POST", body: JSON.stringify(payload) });
