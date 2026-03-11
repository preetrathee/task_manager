import { Bell, Search } from "lucide-react";

import { useAuth } from "../app/auth";
import { useActiveContext } from "../hooks/useActiveContext";
import { Button } from "./Button";

export const Topbar = () => {
  const { user, signOut } = useAuth();
  const { workspaces, projects, workspaceId, projectId, setWorkspaceId, setProjectId, selectedWorkspace } =
    useActiveContext();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-ink-400">Workspace</p>
        <h1 className="section-title text-3xl text-ink-900">{selectedWorkspace?.name ?? "Select workspace"}</h1>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-ink-500">
          <select
            className="rounded-full border border-ink-100 bg-white/80 px-3 py-1"
            value={workspaceId ?? ""}
            onChange={(event) => setWorkspaceId(event.target.value)}
          >
            {workspaces.length === 0 && <option value="">No workspaces</option>}
            {workspaces.map((workspace) => {
              const id = workspace.id ?? workspace._id ?? "";
              return (
                <option key={id} value={id}>
                  {workspace.name}
                </option>
              );
            })}
          </select>
          <select
            className="rounded-full border border-ink-100 bg-white/80 px-3 py-1"
            value={projectId ?? ""}
            onChange={(event) => setProjectId(event.target.value)}
          >
            {projects.length === 0 && <option value="">No projects</option>}
            {projects.map((project) => {
              const id = project.id ?? project._id ?? "";
              return (
                <option key={id} value={id}>
                  {project.key} · {project.name}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <div className="relative hidden w-full max-w-xs md:block">
          <Search className="absolute left-4 top-3 h-4 w-4 text-ink-400" />
          <input
            placeholder="Search issues, projects, people"
            className="w-full rounded-full border border-ink-100 bg-white/80 py-2 pl-10 pr-4 text-sm text-ink-700 focus:border-aurora-500 focus:outline-none"
          />
        </div>
        <button className="rounded-full border border-ink-100 bg-white/80 p-2 text-ink-600">
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-3 rounded-full bg-white/80 px-3 py-2 text-sm text-ink-600">
          <span className="font-semibold text-ink-800">{user?.name ?? "Guest"}</span>
          <Button className="rounded-full px-3 py-1 text-xs" onClick={signOut}>
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
};
