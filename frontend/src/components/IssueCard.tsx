import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

import { Issue } from "../types/issue";
import { StatusBadge } from "./StatusBadge";

export const IssueCard = ({ issue }: { issue: Issue }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: issue.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={[
        "rounded-2xl border border-ink-100 bg-white/80 p-4 shadow-sm",
        isDragging ? "opacity-70" : "",
      ].join(" ")}
      {...attributes}
      {...listeners}
    >
      <header className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-ink-400">{issue.key}</p>
          <h4 className="mt-1 text-sm font-semibold text-ink-900">{issue.title}</h4>
        </div>
        <GripVertical className="h-4 w-4 text-ink-300" />
      </header>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-500">
        <StatusBadge status={issue.status} />
        <span className="rounded-full bg-ink-100 px-2 py-1">{issue.type}</span>
        <span className="rounded-full bg-ink-100 px-2 py-1">{issue.priority}</span>
        {issue.assignee && <span className="rounded-full bg-ink-100 px-2 py-1">{issue.assignee}</span>}
      </div>
    </article>
  );
};
