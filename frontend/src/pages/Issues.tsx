import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { createIssue } from "../api/issues";
import { Button } from "../components/Button";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { IssueDrawer } from "../components/IssueDrawer";
import { IssueTable } from "../components/IssueTable";
import { LoadingState } from "../components/LoadingState";
import { useActiveContext } from "../hooks/useActiveContext";
import { useBoards } from "../hooks/useBoards";
import { useIssues } from "../hooks/useIssues";
import { useUsers } from "../hooks/useUsers";
import { mapIssue } from "../lib/mappers";
import { issueSchema } from "../lib/validators";
import { Issue } from "../types/issue";

export const Issues = () => {
  const [selected, setSelected] = useState<Issue | null>(null);
  const { projectId, isLoading, isError } = useActiveContext();
  const issuesQuery = useIssues(projectId);
  const boardsQuery = useBoards(projectId);
  const usersQuery = useUsers();
  const queryClient = useQueryClient();
  const [showCreate, setShowCreate] = useState(false);
  const form = useForm({
    resolver: zodResolver(issueSchema),
    defaultValues: {
      title: "",
      description: "",
      type: "Story",
      priority: "Medium",
      status: "To Do",
      assignee_id: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: createIssue,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["issues", projectId] });
      toast.success("Issue created.");
      form.reset();
      setShowCreate(false);
    },
    onError: (error: any) => {
      toast.error(error?.message ?? "Issue creation failed.");
    },
  });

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
  const boardId = boardsQuery.data?.data[0]?.id ?? boardsQuery.data?.data[0]?._id;
  const users = usersQuery.data?.data ?? [];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink-400">Issue registry</p>
          <h2 className="section-title text-2xl text-ink-900">All issues</h2>
        </div>
        <Button onClick={() => setShowCreate((prev) => !prev)}>{showCreate ? "Close" : "New Issue"}</Button>
      </div>

      {showCreate && projectId ? (
        <div className="rounded-3xl border border-ink-100 bg-white/70 p-6">
          <form
            className="grid gap-4 md:grid-cols-2"
            onSubmit={form.handleSubmit((values) =>
              createMutation.mutate({
                ...values,
                project_id: projectId,
                board_id: boardId,
                assignee_id: values.assignee_id || undefined,
              })
            )}
          >
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-ink-500">Title</label>
              <input
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                placeholder="Issue title"
                {...form.register("title")}
              />
              {form.formState.errors.title && (
                <p className="mt-1 text-xs text-red-600">{form.formState.errors.title.message}</p>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-ink-500">Description</label>
              <textarea
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                rows={3}
                {...form.register("description")}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-500">Type</label>
              <select
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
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
              <label className="text-xs font-semibold text-ink-500">Priority</label>
              <select
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                {...form.register("priority")}
              >
                <option>Lowest</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Highest</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-500">Status</label>
              <select
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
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
              <label className="text-xs font-semibold text-ink-500">Assignee</label>
              <select
                className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                {...form.register("assignee_id")}
              >
                <option value="">Unassigned</option>
                {users.map((user) => {
                  const id = user.id ?? user._id ?? "";
                  return (
                    <option key={id} value={id}>
                      {user.name} ({user.email})
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="flex items-end">
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Creating..." : "Create issue"}
              </Button>
            </div>
          </form>
        </div>
      ) : null}

      {issues.length === 0 ? (
        <EmptyState title="No issues yet" message="Create your first issue to get started." />
      ) : (
        <IssueTable issues={issues} onSelect={setSelected} />
      )}
      <IssueDrawer issue={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
