export type IssueType = "Epic" | "Story" | "Task" | "Bug" | "Sub-task";
export type IssuePriority = "Lowest" | "Low" | "Medium" | "High" | "Highest";
export type IssueStatus = "To Do" | "In Progress" | "In Review" | "QA" | "Done" | "Blocked";

export type Issue = {
  id: string;
  key: string;
  title: string;
  type: IssueType;
  priority: IssuePriority;
  status: IssueStatus;
  assignee?: string;
  reporter: string;
  sprint?: string;
  labels: string[];
  storyPoints?: number;
};
