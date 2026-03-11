import { useEffect, useMemo, useState } from "react";

import { useProjects } from "./useProjects";
import { useWorkspaces } from "./useWorkspace";

export const useActiveContext = () => {
  const workspacesQuery = useWorkspaces();
  const workspaces = workspacesQuery.data?.data ?? [];
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string | null>(() =>
    localStorage.getItem("proofhub.workspaceId")
  );

  const selectedWorkspace =
    workspaces.find((workspace) => (workspace.id ?? workspace._id) === selectedWorkspaceId) ?? workspaces[0];
  const workspaceId = selectedWorkspace?.id ?? selectedWorkspace?._id;

  const projectsQuery = useProjects(workspaceId);
  const projects = projectsQuery.data?.data ?? [];
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() =>
    localStorage.getItem("proofhub.projectId")
  );

  const selectedProject =
    projects.find((project) => (project.id ?? project._id) === selectedProjectId) ?? projects[0];
  const projectId = selectedProject?.id ?? selectedProject?._id;

  const isLoading = workspacesQuery.isLoading || projectsQuery.isLoading;
  const isError = workspacesQuery.isError || projectsQuery.isError;

  useEffect(() => {
    if (workspaceId && workspaceId !== selectedWorkspaceId) {
      setSelectedWorkspaceId(workspaceId);
      localStorage.setItem("proofhub.workspaceId", workspaceId);
    }
  }, [workspaceId, selectedWorkspaceId]);

  useEffect(() => {
    if (projectId && projectId !== selectedProjectId) {
      setSelectedProjectId(projectId);
      localStorage.setItem("proofhub.projectId", projectId);
    }
  }, [projectId, selectedProjectId]);

  return useMemo(
    () => ({
      workspaceId,
      selectedWorkspace,
      projectId,
      selectedProject,
      workspaces,
      projects,
      workspacesQuery,
      projectsQuery,
      isLoading,
      isError,
      setWorkspaceId: (nextId: string) => {
        setSelectedWorkspaceId(nextId);
        setSelectedProjectId(null);
        localStorage.setItem("proofhub.workspaceId", nextId);
        localStorage.removeItem("proofhub.projectId");
      },
      setProjectId: (nextId: string) => {
        setSelectedProjectId(nextId);
        localStorage.setItem("proofhub.projectId", nextId);
      },
    }),
    [
      workspaceId,
      projectId,
      selectedWorkspace,
      selectedProject,
      workspaces,
      projects,
      workspacesQuery,
      projectsQuery,
      isLoading,
      isError,
      selectedWorkspaceId,
      selectedProjectId,
    ]
  );
};
