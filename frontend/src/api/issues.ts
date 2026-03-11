import { apiFetch } from "./client";
import { ApiResponse, Page } from "./types";

export type IssueDto = {
  id?: string;
  _id?: string;
  project_id: string;
  board_id?: string;
  issue_key: string;
  title: string;
  description?: string;
  type: "Epic" | "Story" | "Task" | "Bug" | "Sub-task";
  priority: "Lowest" | "Low" | "Medium" | "High" | "Highest";
  status: "To Do" | "In Progress" | "In Review" | "QA" | "Done" | "Blocked";
  assignee_id?: string;
  reporter_id: string;
  labels: string[];
  story_points?: number;
  created_at: string;
  updated_at: string;
};

export const fetchIssue = async (issueId: string) =>
  apiFetch<ApiResponse<IssueDto>>(`/issues/${issueId}`);

export const fetchIssues = async (projectId: string) =>
  apiFetch<ApiResponse<Page<IssueDto>>>(`/issues?project_id=${projectId}`);

export type IssueCreate = {
  project_id: string;
  board_id?: string;
  title: string;
  description?: string;
  type: "Epic" | "Story" | "Task" | "Bug" | "Sub-task";
  priority: "Lowest" | "Low" | "Medium" | "High" | "Highest";
  status: "To Do" | "In Progress" | "In Review" | "QA" | "Done" | "Blocked";
  assignee_id?: string;
};

export type IssueUpdate = Partial<
  Pick<IssueCreate, "board_id" | "title" | "description" | "type" | "priority" | "status" | "assignee_id">
>;

export const createIssue = async (payload: IssueCreate) =>
  apiFetch<ApiResponse<IssueDto>>("/issues", { method: "POST", body: JSON.stringify(payload) });

export const updateIssue = async (issueId: string, payload: IssueUpdate) =>
  apiFetch<ApiResponse<IssueDto>>(`/issues/${issueId}`, { method: "PATCH", body: JSON.stringify(payload) });
