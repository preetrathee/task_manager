import { X } from "lucide-react";

import { Issue } from "../types/issue";
import { StatusBadge } from "./StatusBadge";

export const IssueDrawer = ({ issue, onClose }: { issue: Issue | null; onClose: () => void }) => {
  if (!issue) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink-900/40 p-4" role="dialog" aria-modal>
      <div className="glass-panel h-full w-full max-w-xl overflow-y-auto rounded-3xl p-8">
        <header className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-ink-400">{issue.key}</p>
            <h2 className="section-title mt-2 text-2xl text-ink-900">{issue.title}</h2>
          </div>
          <button
            className="rounded-full border border-ink-200 bg-white/80 p-2 text-ink-600 hover:bg-white"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="mt-6 space-y-4 text-sm text-ink-600">
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={issue.status} />
            <span className="rounded-full bg-ink-100 px-3 py-1">{issue.type}</span>
            <span className="rounded-full bg-ink-100 px-3 py-1">{issue.priority}</span>
            {issue.storyPoints && <span className="rounded-full bg-ink-100 px-3 py-1">{issue.storyPoints} pts</span>}
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Assignee</p>
            <p className="mt-1 text-ink-800">{issue.assignee ?? "Unassigned"}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Reporter</p>
            <p className="mt-1 text-ink-800">{issue.reporter}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Labels</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {issue.labels.length === 0 ? (
                <span className="text-ink-400">No labels</span>
              ) : (
                issue.labels.map((label) => (
                  <span key={label} className="rounded-full bg-aurora-100 px-3 py-1 text-xs text-aurora-700">
                    {label}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
