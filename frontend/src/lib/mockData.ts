import { Board } from "../types/board";
import { Issue } from "../types/issue";
import { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "proj-1",
    key: "PH",
    name: "ProofHub Core",
    description: "Platform foundations and shared infrastructure.",
    lead: "Amira Patel",
    status: "Active",
  },
  {
    id: "proj-2",
    key: "ENG",
    name: "Engineering Velocity",
    description: "Workflow improvements and performance initiatives.",
    lead: "Kai Rivera",
    status: "Active",
  },
];

export const sampleIssues: Issue[] = [
  {
    id: "issue-1",
    key: "PH-101",
    title: "Workspace onboarding flow",
    type: "Story",
    priority: "High",
    status: "In Progress",
    assignee: "Olivia",
    reporter: "Amira",
    sprint: "Sprint 8",
    labels: ["onboarding", "ux"],
    storyPoints: 8,
  },
  {
    id: "issue-2",
    key: "PH-102",
    title: "Realtime issue updates",
    type: "Task",
    priority: "Medium",
    status: "To Do",
    assignee: "Noah",
    reporter: "Kai",
    sprint: "Sprint 8",
    labels: ["realtime"],
    storyPoints: 5,
  },
  {
    id: "issue-3",
    key: "PH-103",
    title: "Audit log export",
    type: "Bug",
    priority: "Low",
    status: "In Review",
    assignee: "Zara",
    reporter: "Amira",
    sprint: "Sprint 8",
    labels: ["admin", "compliance"],
    storyPoints: 3,
  },
  {
    id: "issue-4",
    key: "PH-104",
    title: "Board performance upgrades",
    type: "Task",
    priority: "Highest",
    status: "Done",
    assignee: "Ethan",
    reporter: "Kai",
    sprint: "Sprint 7",
    labels: ["performance"],
    storyPoints: 13,
  },
];

export const board: Board = {
  id: "board-1",
  name: "Product Delivery",
  type: "kanban",
  columns: [
    {
      id: "col-1",
      name: "To Do",
      status: "To Do",
      issues: sampleIssues.filter((issue) => issue.status === "To Do"),
    },
    {
      id: "col-2",
      name: "In Progress",
      status: "In Progress",
      issues: sampleIssues.filter((issue) => issue.status === "In Progress"),
    },
    {
      id: "col-3",
      name: "In Review",
      status: "In Review",
      issues: sampleIssues.filter((issue) => issue.status === "In Review"),
    },
    {
      id: "col-4",
      name: "Done",
      status: "Done",
      issues: sampleIssues.filter((issue) => issue.status === "Done"),
    },
  ],
};
