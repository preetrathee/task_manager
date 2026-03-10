import { useQuery } from "@tanstack/react-query";

import { fetchIssues } from "../api/issues";

export const useIssues = (projectId?: string) =>
  useQuery({
    queryKey: ["issues", projectId],
    queryFn: () => fetchIssues(projectId!),
    enabled: Boolean(projectId),
  });
