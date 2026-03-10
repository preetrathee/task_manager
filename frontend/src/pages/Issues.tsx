import { useState } from "react";

import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { IssueDrawer } from "../components/IssueDrawer";
import { IssueTable } from "../components/IssueTable";
import { LoadingState } from "../components/LoadingState";
import { useActiveContext } from "../hooks/useActiveContext";
import { useIssues } from "../hooks/useIssues";
import { mapIssue } from "../lib/mappers";
import { Issue } from "../types/issue";

export const Issues = () => {
  const [selected, setSelected] = useState<Issue | null>(null);
  const { projectId, isLoading, isError } = useActiveContext();
  const issuesQuery = useIssues(projectId);

  if (isLoading || issuesQuery.isLoading) {
    return <LoadingState label="Loading issues" />;
  }

  if (isError || issuesQuery.isError) {
    return <ErrorState title="Issues unavailable" message="Unable to fetch issues." />;
  }

  if (!projectId) {
    return <EmptyState title="No project selected" message="Create a project to start tracking issues." />;
  }

  const issues = issuesQuery.data?.data.items.map(mapIssue) ?? [];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink-400">Issue registry</p>
          <h2 className="section-title text-2xl text-ink-900">All issues</h2>
        </div>
        <button className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-ink-50">New Issue</button>
      </div>
      {issues.length === 0 ? (
        <EmptyState title="No issues yet" message="Create your first issue to get started." />
      ) : (
        <IssueTable issues={issues} onSelect={setSelected} />
      )}
      <IssueDrawer issue={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
