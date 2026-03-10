import { Issue } from "./issue";

export type BoardColumn = {
  id: string;
  name: string;
  status: string;
  issues: Issue[];
};

export type Board = {
  id: string;
  name: string;
  type: "kanban" | "scrum";
  columns: BoardColumn[];
};
