import { apiFetch } from "./client";
import { ApiResponse } from "./types";

export type ProjectDto = {
  id?: string;
  _id?: string;
  workspace_id: string;
  key: string;
  name: string;
  description?: string;
  lead_id: string;
  created_at: string;
  updated_at: string;
};

export const fetchProjects = async (workspaceId: string) =>
  apiFetch<ApiResponse<ProjectDto[]>>(`/projects?workspace_id=${workspaceId}`);

export type ProjectCreate = {
  workspace_id: string;
  key: string;
  name: string;
  description?: string;
};

export const createProject = async (payload: ProjectCreate) =>
  apiFetch<ApiResponse<ProjectDto>>("/projects", { method: "POST", body: JSON.stringify(payload) });
