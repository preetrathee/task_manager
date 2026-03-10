import { useQuery } from "@tanstack/react-query";

import { fetchMe } from "../api/auth";

export const useMe = () =>
  useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
    retry: false,
  });
