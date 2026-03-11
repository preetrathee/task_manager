import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { createComment } from "../api/comments";
import { updateIssue } from "../api/issues";
import { useActiveContext } from "../hooks/useActiveContext";
import { useUsers } from "../hooks/useUsers";
import { useComments } from "../hooks/useComments";
import { issueSchema } from "../lib/validators";
import { Issue } from "../types/issue";
import { CommentList } from "./CommentList";
import { StatusBadge } from "./StatusBadge";

export const IssueDrawer = ({ issue, onClose }: { issue: Issue | null; onClose: () => void }) => {
  if (!issue) return null;

  const queryClient = useQueryClient();
  const { projectId } = useActiveContext();
  const commentsQuery = useComments(issue.id);
  const usersQuery = useUsers();
  const form = useForm({
    resolver: zodResolver(issueSchema),
    defaultValues: {
      title: issue.title,
      description: "",
      type: issue.type,
      priority: issue.priority,
      status: issue.status,
      assignee_id: issue.assignee ?? "",
    },
  });

  useEffect(() => {
    form.reset({
      title: issue.title,
      description: "",
      type: issue.type,
      priority: issue.priority,
      status: issue.status,
      assignee_id: issue.assignee ?? "",
    });
  }, [issue, form]);

  const updateMutation = useMutation({
    mutationFn: (payload: any) => updateIssue(issue.id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["issues", projectId] });
      toast.success("Issue updated.");
    },
    onError: (error: any) => {
      toast.error(error?.message ?? "Issue update failed.");
    },
  });

  const commentForm = useForm({ defaultValues: { body: "" } });
  const commentMutation = useMutation({
    mutationFn: (body: string) => createComment(issue.id, body),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["comments", issue.id] });
      commentForm.reset();
      toast.success("Comment added.");
    },
    onError: (error: any) => {
      toast.error(error?.message ?? "Comment failed.");
    },
  });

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

        <form
          className="mt-6 space-y-4 text-sm text-ink-600"
          onSubmit={form.handleSubmit((values) =>
            updateMutation.mutate({ ...values, assignee_id: values.assignee_id || undefined })
          )}
        >
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={issue.status} />
            <span className="rounded-full bg-ink-100 px-3 py-1">{issue.type}</span>
            <span className="rounded-full bg-ink-100 px-3 py-1">{issue.priority}</span>
            {issue.storyPoints && <span className="rounded-full bg-ink-100 px-3 py-1">{issue.storyPoints} pts</span>}
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Assignee</p>
            <select
              className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-3 py-2 text-sm"
              {...form.register("assignee_id")}
            >
              <option value="">Unassigned</option>
              {(usersQuery.data?.data ?? []).map((user) => {
                const id = user.id ?? user._id ?? "";
                return (
                  <option key={id} value={id}>
                    {user.name} ({user.email})
                  </option>
                );
              })}
            </select>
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

          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="text-xs uppercase tracking-wide text-ink-400">Status</label>
              <select
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-3 py-2 text-sm"
                {...form.register("status")}
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>In Review</option>
                <option>QA</option>
                <option>Done</option>
                <option>Blocked</option>
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wide text-ink-400">Type</label>
              <select
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-3 py-2 text-sm"
                {...form.register("type")}
              >
                <option>Epic</option>
                <option>Story</option>
                <option>Task</option>
                <option>Bug</option>
                <option>Sub-task</option>
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wide text-ink-400">Priority</label>
              <select
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-3 py-2 text-sm"
                {...form.register("priority")}
              >
                <option>Lowest</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Highest</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-ink-400">Title</label>
            <input
              className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-2 text-sm"
              {...form.register("title")}
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-ink-400">Description</label>
            <textarea
              className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-2 text-sm"
              rows={4}
              {...form.register("description")}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-ink-50"
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>

        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink-800">Comments</h3>
            <span className="text-xs text-ink-400">
              {commentsQuery.data?.data.items.length ?? 0} total
            </span>
          </div>
          <form
            className="space-y-3"
            onSubmit={commentForm.handleSubmit((values) => commentMutation.mutate(values.body))}
          >
            <textarea
              className="w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
              rows={3}
              placeholder="Write a comment"
              {...commentForm.register("body", { required: true })}
            />
            <button
              type="submit"
              className="rounded-full border border-ink-200 px-4 py-2 text-xs font-semibold text-ink-700"
              disabled={commentMutation.isPending}
            >
              {commentMutation.isPending ? "Posting..." : "Add comment"}
            </button>
          </form>
          {commentsQuery.isLoading ? (
            <p className="text-xs text-ink-400">Loading comments...</p>
          ) : commentsQuery.isError ? (
            <p className="text-xs text-red-600">Unable to load comments.</p>
          ) : (
            <CommentList comments={commentsQuery.data?.data.items ?? []} />
          )}
        </div>
      </div>
    </div>
  );
};
