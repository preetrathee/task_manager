import { apiFetch } from "./client";
import { ApiResponse, Page } from "./types";

export type CommentDto = {
  id?: string;
  _id?: string;
  issue_id: string;
  author_id: string;
  body: string;
  mentions: string[];
  created_at: string;
  updated_at: string;
  edited_at?: string | null;
};

export const fetchComments = async (issueId: string) =>
  apiFetch<ApiResponse<Page<CommentDto>>>(`/comments?issue_id=${issueId}`);

export const createComment = async (issueId: string, body: string, mentions: string[] = []) =>
  apiFetch<ApiResponse<CommentDto>>(`/comments?issue_id=${issueId}`, {
    method: "POST",
    body: JSON.stringify({ body, mentions }),
  });
