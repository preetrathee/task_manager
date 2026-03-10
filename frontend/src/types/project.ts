export type Project = {
  id: string;
  key: string;
  name: string;
  description?: string;
  lead_id: string;
  status?: "Active" | "Archived";
};
