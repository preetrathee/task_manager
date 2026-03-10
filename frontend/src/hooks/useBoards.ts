import { useQuery } from "@tanstack/react-query";

import { fetchBoards } from "../api/boards";

export const useBoards = (projectId?: string) =>
  useQuery({
    queryKey: ["boards", projectId],
    queryFn: () => fetchBoards(projectId!),
    enabled: Boolean(projectId),
  });
