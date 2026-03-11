import { apiFetch } from "./client";
import { ApiResponse } from "./types";

export type BoardColumnDto = {
  id?: string;
  _id?: string;
  board_id: string;
  name: string;
  status: string;
  position: number;
  wip_limit?: number;
};

export type BoardDto = {
  id?: string;
  _id?: string;
  project_id: string;
  name: string;
  type: "kanban" | "scrum";
  column_order: string[];
  columns: BoardColumnDto[];
};

export const fetchBoards = async (projectId: string) =>
  apiFetch<ApiResponse<BoardDto[]>>(`/boards?project_id=${projectId}`);

export type BoardCreate = {
  project_id: string;
  name: string;
  type: "kanban" | "scrum";
  columns: Array<{
    name: string;
    status: string;
    position: number;
    wip_limit?: number;
  }>;
};

export const createBoard = async (payload: BoardCreate) =>
  apiFetch<ApiResponse<BoardDto>>("/boards", { method: "POST", body: JSON.stringify(payload) });
