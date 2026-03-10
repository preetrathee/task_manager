import { useQuery } from "@tanstack/react-query";

import { fetchProjects } from "../api/projects";

export const useProjects = (workspaceId?: string) =>
  useQuery({
    queryKey: ["projects", workspaceId],
    queryFn: () => fetchProjects(workspaceId!),
    enabled: Boolean(workspaceId),
  });
