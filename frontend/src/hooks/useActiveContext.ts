import { useMemo } from "react";

import { useProjects } from "./useProjects";
import { useWorkspaces } from "./useWorkspace";

export const useActiveContext = () => {
  const workspacesQuery = useWorkspaces();
  const firstWorkspace = workspacesQuery.data?.data[0];
  const workspaceId = firstWorkspace?.id ?? firstWorkspace?._id;

  const projectsQuery = useProjects(workspaceId);
  const firstProject = projectsQuery.data?.data[0];
  const projectId = firstProject?.id ?? firstProject?._id;

  const isLoading = workspacesQuery.isLoading || projectsQuery.isLoading;
  const isError = workspacesQuery.isError || projectsQuery.isError;

  return useMemo(
    () => ({
      workspaceId,
      projectId,
      workspacesQuery,
      projectsQuery,
      isLoading,
      isError,
    }),
    [workspaceId, projectId, workspacesQuery, projectsQuery, isLoading, isError]
  );
};
