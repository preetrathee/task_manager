import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { SortableContext, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { createBoard } from "../api/boards";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { IssueCard } from "../components/IssueCard";
import { LoadingState } from "../components/LoadingState";
import { useActiveContext } from "../hooks/useActiveContext";
import { useBoards } from "../hooks/useBoards";
import { useIssues } from "../hooks/useIssues";
import { mapBoard, mapIssue } from "../lib/mappers";
import { boardSchema } from "../lib/validators";
import { Board as BoardType } from "../types/board";

export const Board = () => {
  const { projectId, isLoading, isError } = useActiveContext();
  const boardsQuery = useBoards(projectId);
  const issuesQuery = useIssues(projectId);
  const queryClient = useQueryClient();
  const [showCreate, setShowCreate] = useState(false);
  const [board, setBoard] = useState<BoardType | null>(null);

  const form = useForm<{
    name: string;
    type: "kanban" | "scrum";
    columns: { name: string; status: string; position: number; wip_limit?: number }[];
  }>({
    resolver: zodResolver(boardSchema),
    defaultValues: {
      name: "Product Delivery",
      type: "kanban",
      columns: [
        { name: "To Do", status: "To Do", position: 0 },
        { name: "In Progress", status: "In Progress", position: 1 },
        { name: "In Review", status: "In Review", position: 2 },
        { name: "QA", status: "QA", position: 3 },
        { name: "Done", status: "Done", position: 4 },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({ control: form.control, name: "columns" });

  const createBoardMutation = useMutation({
    mutationFn: createBoard,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["boards", projectId] });
      toast.success("Board created.");
      setShowCreate(false);
    },
    onError: (error: any) => {
      toast.error(error?.message ?? "Board creation failed.");
    },
  });

  useEffect(() => {
    const boardData = boardsQuery.data?.data[0];
    const issueData = issuesQuery.data?.data.items.map(mapIssue) ?? [];
    if (boardData) {
      setBoard(mapBoard(boardData, issueData));
    }
  }, [boardsQuery.data, issuesQuery.data]);

  const issueLookup = useMemo(() => {
    const map = new Map<string, { columnId: string }>();
    if (!board) return map;
    board.columns.forEach((column) => {
      column.issues.forEach((issue) => {
        map.set(issue.id, { columnId: column.id });
      });
    });
    return map;
  }, [board]);

  if (isLoading || boardsQuery.isLoading || issuesQuery.isLoading) {
    return <LoadingState label="Loading board" />;
  }

  if (isError || boardsQuery.isError || issuesQuery.isError) {
    return <ErrorState title="Board unavailable" message="Unable to load board data." />;
  }

  if (!projectId) {
    return <EmptyState title="No project selected" message="Create a project to start a board." />;
  }

  if (!board) {
    return (
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">Boards</p>
            <h2 className="section-title text-2xl text-ink-900">Create your first board</h2>
          </div>
          <Button onClick={() => setShowCreate((prev) => !prev)}>
            {showCreate ? "Close" : "New Board"}
          </Button>
        </div>
        {showCreate ? (
          <Card className="space-y-4">
            <form
              className="space-y-4"
              onSubmit={form.handleSubmit((values) =>
                createBoardMutation.mutate({ ...values, project_id: projectId })
              )}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-ink-500">Board name</label>
                  <input
                    className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                    {...form.register("name")}
                  />
                  {form.formState.errors.name && (
                    <p className="mt-1 text-xs text-red-600">{form.formState.errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-500">Board type</label>
                  <select
                    className="mt-2 w-full rounded-2xl border border-ink-100 bg-white/80 px-4 py-3 text-sm"
                    {...form.register("type")}
                  >
                    <option value="kanban">Kanban</option>
                    <option value="scrum">Scrum</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-wide text-ink-400">Columns</p>
                  <Button
                    type="button"
                    className="rounded-full px-3 py-1 text-xs"
                    onClick={() =>
                      append({ name: "New Column", status: "To Do", position: fields.length })
                    }
                  >
                    Add column
                  </Button>
                </div>
                {fields.map((field, index) => (
                  <div key={field.id} className="grid gap-3 md:grid-cols-[2fr_2fr_1fr_auto]">
                    <input
                      className="rounded-2xl border border-ink-100 bg-white/80 px-4 py-2 text-sm"
                      placeholder="Column name"
                      {...form.register(`columns.${index}.name` as const)}
                    />
                    <input
                      className="rounded-2xl border border-ink-100 bg-white/80 px-4 py-2 text-sm"
                      placeholder="Status label"
                      {...form.register(`columns.${index}.status` as const)}
                    />
                    <input
                      type="number"
                      className="rounded-2xl border border-ink-100 bg-white/80 px-4 py-2 text-sm"
                      {...form.register(`columns.${index}.position` as const, { valueAsNumber: true })}
                    />
                    <Button type="button" className="rounded-full px-3 py-1 text-xs" onClick={() => remove(index)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>

              <Button type="submit" disabled={createBoardMutation.isPending}>
                {createBoardMutation.isPending ? "Creating..." : "Create board"}
              </Button>
            </form>
          </Card>
        ) : (
          <EmptyState title="No board yet" message="Create your first board to track issues." />
        )}
      </section>
    );
  }

  const handleDragEnd = (event: DragEndEvent) => {
    if (!board) return;
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const source = issueLookup.get(String(active.id));
    const target = issueLookup.get(String(over.id));
    if (!source || !target) return;

    if (source.columnId === target.columnId) {
      const columnIndex = board.columns.findIndex((col) => col.id === source.columnId);
      const column = board.columns[columnIndex];
      const oldIndex = column.issues.findIndex((issue) => issue.id === active.id);
      const newIndex = column.issues.findIndex((issue) => issue.id === over.id);
      const updatedColumn = {
        ...column,
        issues: arrayMove(column.issues, oldIndex, newIndex),
      };
      const updatedColumns = [...board.columns];
      updatedColumns[columnIndex] = updatedColumn;
      setBoard({ ...board, columns: updatedColumns });
      return;
    }

    const sourceIndex = board.columns.findIndex((col) => col.id === source.columnId);
    const targetIndex = board.columns.findIndex((col) => col.id === target.columnId);
    const sourceColumn = board.columns[sourceIndex];
    const targetColumn = board.columns[targetIndex];

    const issue = sourceColumn.issues.find((item) => item.id === active.id);
    if (!issue) return;

    const updatedSource = {
      ...sourceColumn,
      issues: sourceColumn.issues.filter((item) => item.id !== active.id),
    };
    const updatedTarget = {
      ...targetColumn,
      issues: [issue, ...targetColumn.issues],
    };

    const updatedColumns = [...board.columns];
    updatedColumns[sourceIndex] = updatedSource;
    updatedColumns[targetIndex] = updatedTarget;
    setBoard({ ...board, columns: updatedColumns });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink-400">{board.type}</p>
          <h2 className="section-title text-2xl text-ink-900">{board.name}</h2>
        </div>
      </div>
      <DndContext onDragEnd={handleDragEnd}>
        <div className="grid gap-6 xl:grid-cols-4">
          {board.columns.map((column) => (
            <Card key={column.id} className="flex h-full flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-ink-400">{column.status}</p>
                  <h3 className="text-lg font-semibold text-ink-900">{column.name}</h3>
                </div>
                <span className="rounded-full bg-ink-100 px-2 py-1 text-xs text-ink-600">
                  {column.issues.length}
                </span>
              </div>

              <SortableContext items={column.issues.map((issue) => issue.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {column.issues.map((issue) => (
                    <IssueCard key={issue.id} issue={issue} />
                  ))}
                </div>
              </SortableContext>
            </Card>
          ))}
        </div>
      </DndContext>
    </section>
  );
};
