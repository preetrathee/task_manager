import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { createProject } from "../api/projects";
import { createWorkspace } from "../api/workspaces";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { useActiveContext } from "../hooks/useActiveContext";
import { mapProject } from "../lib/mappers";
import { projectSchema, workspaceSchema } from "../lib/validators";

export const Projects = () => {
  const queryClient = useQueryClient();
  const {
    projectsQuery,
    workspaces,
    workspaceId,
    setWorkspaceId,
    setProjectId,
    isLoading,
    isError,
  } = useActiveContext();
  const [showProjectForm, setShowProjectForm] = useState(false);

  const workspaceForm = useForm<{ name: string; slug: string }>({
    resolver: zodResolver(workspaceSchema),
  });
  const projectForm = useForm<{ key: string; name: string; description?: string }>({
    resolver: zodResolver(projectSchema),
  });

  const createWorkspaceMutation = useMutation({
    mutationFn: createWorkspace,
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      const id = data.data.id ?? data.data._id;
      if (id) {
        setWorkspaceId(id);
      }
      workspaceForm.reset();
      toast.success("Workspace created.");
    },
    onError: (error: any) => {
      toast.error(error?.message ?? "Workspace creation failed.");
    },
  });

  const createProjectMutation = useMutation({
    mutationFn: createProject,
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({ queryKey: ["projects"] });
      const id = data.data.id ?? data.data._id;
      if (id) {
        setProjectId(id);
      }
      projectForm.reset();
      setShowProjectForm(false);
      toast.success("Project created.");
    },
    onError: (error: any) => {
      toast.error(error?.message ?? "Project creation failed.");
    },
  });

  if (isLoading) return <LoadingState label="Loading projects" />;
  if (isError) return <ErrorState title="Projects unavailable" message="Unable to fetch project data." />;

  const projects = projectsQuery.data?.data.map(mapProject) ?? [];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink-400">Portfolio</p>
          <h2 className="section-title text-2xl text-ink-900">Projects</h2>
        </div>
        {workspaceId && (
          <Button onClick={() => setShowProjectForm((prev) => !prev)}>
            {showProjectForm ? "Close" : "New Project"}
          </Button>
        )}
      </div>

      {workspaces.length === 0 ? (
        <Card className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Setup</p>
            <h3 className="section-title text-xl text-ink-900">Create your first workspace</h3>
          </div>
          <form
            className="grid gap-4 md:grid-cols-2"
            onSubmit={workspaceForm.handleSubmit((values) => createWorkspaceMutation.mutate(values))}
          >
            <div>
              <label className="text-xs font-semibold text-ink-500">Workspace name</label>
              <input
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                placeholder="Aurora Labs"
                {...workspaceForm.register("name")}
              />
              {workspaceForm.formState.errors.name && (
                <p className="mt-1 text-xs text-red-600">{workspaceForm.formState.errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-500">Workspace slug</label>
              <input
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                placeholder="aurora-labs"
                {...workspaceForm.register("slug")}
              />
              {workspaceForm.formState.errors.slug && (
                <p className="mt-1 text-xs text-red-600">{workspaceForm.formState.errors.slug.message}</p>
              )}
            </div>
            <div className="md:col-span-2">
              <Button type="submit" disabled={createWorkspaceMutation.isPending}>
                {createWorkspaceMutation.isPending ? "Creating..." : "Create workspace"}
              </Button>
            </div>
          </form>
        </Card>
      ) : null}

      {workspaceId && showProjectForm ? (
        <Card className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">New project</p>
            <h3 className="section-title text-xl text-ink-900">Create a project</h3>
          </div>
          <form
            className="grid gap-4 md:grid-cols-2"
            onSubmit={projectForm.handleSubmit((values) =>
              createProjectMutation.mutate({ ...values, workspace_id: workspaceId })
            )}
          >
            <div>
              <label className="text-xs font-semibold text-ink-500">Project key</label>
              <input
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm uppercase"
                placeholder="PH"
                {...projectForm.register("key")}
              />
              {projectForm.formState.errors.key && (
                <p className="mt-1 text-xs text-red-600">{projectForm.formState.errors.key.message}</p>
              )}
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-500">Project name</label>
              <input
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                placeholder="ProofHub Core"
                {...projectForm.register("name")}
              />
              {projectForm.formState.errors.name && (
                <p className="mt-1 text-xs text-red-600">{projectForm.formState.errors.name.message}</p>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-ink-500">Description</label>
              <textarea
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                rows={3}
                placeholder="Describe the project focus"
                {...projectForm.register("description")}
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" disabled={createProjectMutation.isPending}>
                {createProjectMutation.isPending ? "Creating..." : "Create project"}
              </Button>
            </div>
          </form>
        </Card>
      ) : null}

      {workspaceId && projects.length === 0 ? (
        <EmptyState title="No projects yet" message="Spin up your first workspace project." />
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-ink-400">{project.key}</p>
                  <h3 className="section-title text-xl text-ink-900">{project.name}</h3>
                </div>
                <span className="rounded-full bg-aurora-100 px-3 py-1 text-xs font-semibold text-aurora-700">
                  {project.status ?? "Active"}
                </span>
              </div>
              <p className="text-sm text-ink-600">{project.description ?? "No description yet."}</p>
              <div className="flex items-center justify-between text-xs text-ink-500">
                <span>Lead: {project.lead_id}</span>
                <Button className="rounded-full px-3 py-1 text-xs" onClick={() => setProjectId(project.id)}>
                  Select
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};
