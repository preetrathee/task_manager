import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { mapProject } from "../lib/mappers";
import { useActiveContext } from "../hooks/useActiveContext";

export const Projects = () => {
  const { projectsQuery, isLoading, isError } = useActiveContext();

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
        <button className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-ink-50">New Project</button>
      </div>
      {projects.length === 0 ? (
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
                <span>Boards: 1</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};
