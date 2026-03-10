import { ArrowUpRight, CheckCircle2, Flame, Timer } from "lucide-react";

import { Card } from "../components/Card";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { useActiveContext } from "../hooks/useActiveContext";
import { EmptyState } from "../components/EmptyState";
import { useIssues } from "../hooks/useIssues";
import { mapIssue, mapProject } from "../lib/mappers";

export const Dashboard = () => {
  const { projectId, projectsQuery, isLoading, isError } = useActiveContext();
  const issuesQuery = useIssues(projectId);

  if (isLoading || issuesQuery.isLoading) {
    return <LoadingState label="Loading workspace" />;
  }

  if (isError || issuesQuery.isError) {
    return <ErrorState title="Dashboard offline" message="Analytics service is not reachable." />;
  }
  if (!projectId) {
    return <EmptyState title="No project selected" message="Create a project to unlock analytics." />;
  }
  const projects = projectsQuery.data?.data.map(mapProject) ?? [];
  const issues = issuesQuery.data?.data.items.map(mapIssue) ?? [];
  const resolvedCount = issues.filter((issue) => issue.status === "Done").length;
  const inProgressCount = issues.filter((issue) => issue.status === "In Progress").length;

  return (
    <section className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-ink-400">Open Issues</p>
              <p className="mt-2 text-3xl font-semibold text-ink-900">{issues.length}</p>
            </div>
            <div className="rounded-2xl bg-aurora-100 p-3 text-aurora-700">
              <Flame className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 text-sm text-ink-500">{inProgressCount} in progress across teams</p>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-ink-400">Sprint Health</p>
              <p className="mt-2 text-3xl font-semibold text-ink-900">84%</p>
            </div>
            <div className="rounded-2xl bg-sunset-100 p-3 text-sunset-700">
              <Timer className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 text-sm text-ink-500">6 days left in Sprint 8</p>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-ink-400">Resolved Today</p>
              <p className="mt-2 text-3xl font-semibold text-ink-900">{resolvedCount}</p>
            </div>
            <div className="rounded-2xl bg-ink-900 p-3 text-ink-50">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 text-sm text-ink-500">Cycle time down 14%</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-ink-400">Active Projects</p>
              <h2 className="section-title mt-2 text-2xl text-ink-900">Momentum snapshot</h2>
            </div>
            <ArrowUpRight className="h-5 w-5 text-ink-400" />
          </div>
          <div className="mt-6 space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="flex items-center justify-between rounded-2xl bg-ink-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-ink-900">{project.name}</p>
                  <p className="text-xs text-ink-500">{project.description ?? "No description yet."}</p>
                </div>
                <span className="rounded-full bg-ink-900 px-3 py-1 text-xs text-ink-50">
                  {project.key}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide text-ink-400">Recent Activity</p>
          <h2 className="section-title mt-2 text-2xl text-ink-900">Today</h2>
          <div className="mt-6 space-y-4">
            {issues.slice(0, 3).map((issue) => (
              <div key={issue.id} className="rounded-2xl border border-ink-100 bg-white/70 p-4">
                <p className="text-xs font-semibold text-ink-400">{issue.key}</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{issue.title}</p>
                <p className="mt-2 text-xs text-ink-500">{issue.assignee ?? "Unassigned"} updated status</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};
