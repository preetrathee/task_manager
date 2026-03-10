import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { SortableContext, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";

import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { IssueCard } from "../components/IssueCard";
import { LoadingState } from "../components/LoadingState";
import { useActiveContext } from "../hooks/useActiveContext";
import { useBoards } from "../hooks/useBoards";
import { useIssues } from "../hooks/useIssues";
import { mapBoard, mapIssue } from "../lib/mappers";
import { Board as BoardType } from "../types/board";

export const Board = () => {
  const { projectId, isLoading, isError } = useActiveContext();
  const boardsQuery = useBoards(projectId);
  const issuesQuery = useIssues(projectId);
  const [board, setBoard] = useState<BoardType | null>(null);

  useEffect(() => {
    const boardData = boardsQuery.data?.data[0];
    const issueData = issuesQuery.data?.data.items.map(mapIssue) ?? [];
    if (boardData) {
      setBoard(mapBoard(boardData, issueData));
    }
  }, [boardsQuery.data, issuesQuery.data]);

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
    return <EmptyState title="No board yet" message="Create your first board to track issues." />;
  }

  const issueLookup = useMemo(() => {
    const map = new Map<string, { columnId: string }>();
    board.columns.forEach((column) => {
      column.issues.forEach((issue) => {
        map.set(issue.id, { columnId: column.id });
      });
    });
    return map;
  }, [board]);

  const handleDragEnd = (event: DragEndEvent) => {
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
      <div>
        <p className="text-xs uppercase tracking-wide text-ink-400">Kanban</p>
        <h2 className="section-title text-2xl text-ink-900">{board.name}</h2>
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
