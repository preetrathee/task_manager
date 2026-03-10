import { BoardDto } from "../api/boards";
import { IssueDto } from "../api/issues";
import { ProjectDto } from "../api/projects";
import { Board } from "../types/board";
import { Issue } from "../types/issue";
import { Project } from "../types/project";

export const mapProject = (project: ProjectDto): Project => ({
  id: project.id ?? project._id ?? "",
  key: project.key,
  name: project.name,
  description: project.description,
  lead_id: project.lead_id,
  status: "Active",
});

export const mapIssue = (issue: IssueDto): Issue => ({
  id: issue.id ?? issue._id ?? "",
  key: issue.issue_key,
  title: issue.title,
  type: issue.type,
  priority: issue.priority,
  status: issue.status,
  assignee: issue.assignee_id,
  reporter: issue.reporter_id,
  labels: issue.labels,
  storyPoints: issue.story_points,
  sprint: issue.sprint_id,
});

export const mapBoard = (board: BoardDto, issues: Issue[]): Board => ({
  id: board.id ?? board._id ?? "",
  name: board.name,
  type: board.type,
  columns: board.columns
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((column) => ({
      id: column.id ?? column._id ?? "",
      name: column.name,
      status: column.status,
      issues: issues.filter((issue) => issue.status === column.status),
    })),
});
