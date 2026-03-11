import { cn } from "../lib/utils";
import { IssueStatus } from "../types/issue";

const palette: Record<IssueStatus, string> = {
  "To Do": "bg-ink-100 text-ink-700",
  "In Progress": "bg-aurora-100 text-aurora-700",
  "In Review": "bg-sunset-100 text-sunset-700",
  QA: "bg-blue-100 text-blue-700",
  Done: "bg-ink-900 text-ink-50",
  Blocked: "bg-red-100 text-red-700",
};

export const StatusBadge = ({ status }: { status: IssueStatus }) => (
  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", palette[status])}>{status}</span>
);
