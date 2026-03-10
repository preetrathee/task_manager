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
  status: "To Do" | "In Progress" | "In Review" | "Done" | "Blocked";
  assignee_id?: string;
  reporter_id: string;
  labels: string[];
  story_points?: number;
  created_at: string;
  updated_at: string;
};

export const fetchIssues = async (projectId: string) =>
  apiFetch<ApiResponse<Page<IssueDto>>>(`/issues?project_id=${projectId}`);
