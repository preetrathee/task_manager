import { Issue } from "../types/issue";
import { StatusBadge } from "./StatusBadge";

export const IssueTable = ({ issues, onSelect }: { issues: Issue[]; onSelect: (issue: Issue) => void }) => (
  <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white/80">
    <table className="w-full text-left text-sm">
      <thead className="bg-ink-50 text-xs uppercase tracking-wider text-ink-400">
        <tr>
          <th className="px-6 py-4">Key</th>
          <th className="px-6 py-4">Title</th>
          <th className="px-6 py-4">Status</th>
          <th className="px-6 py-4">Assignee</th>
          <th className="px-6 py-4">Priority</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-ink-100">
        {issues.map((issue) => (
          <tr
            key={issue.id}
            className="cursor-pointer transition hover:bg-ink-50"
            onClick={() => onSelect(issue)}
          >
            <td className="px-6 py-4 font-semibold text-ink-600">{issue.key}</td>
            <td className="px-6 py-4 text-ink-900">{issue.title}</td>
            <td className="px-6 py-4">
              <StatusBadge status={issue.status} />
            </td>
            <td className="px-6 py-4 text-ink-500">{issue.assignee ?? "Unassigned"}</td>
            <td className="px-6 py-4 text-ink-500">{issue.priority}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
