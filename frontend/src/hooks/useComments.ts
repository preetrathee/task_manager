import { useQuery } from "@tanstack/react-query";

import { fetchComments } from "../api/comments";

export const useComments = (issueId?: string) =>
  useQuery({
    queryKey: ["comments", issueId],
    queryFn: () => fetchComments(issueId!),
    enabled: Boolean(issueId),
  });
