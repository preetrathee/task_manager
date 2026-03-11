import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { tokenStore } from "../api/client";

const WS_URL =
  import.meta.env.VITE_WS_URL ??
  `${window.location.protocol === "https:" ? "wss" : "ws"}://${window.location.host}/ws`;

type RealtimeEvent = {
  type: string;
  project_id?: string;
  issue_id?: string;
};

export const useRealtime = (projectId?: string) => {
  const queryClient = useQueryClient();
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const token = tokenStore.getTokens()?.accessToken;
    if (!projectId || !token) return;

    const socket = new WebSocket(`${WS_URL}/projects/${projectId}?token=${encodeURIComponent(token)}`);
    socketRef.current = socket;

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as RealtimeEvent;
        if (data.type?.startsWith("issue.")) {
          queryClient.invalidateQueries({ queryKey: ["issues", projectId] });
          queryClient.invalidateQueries({ queryKey: ["boards", projectId] });
        }
        if (data.type === "comment.created") {
          queryClient.invalidateQueries({ queryKey: ["issues", projectId] });
        }
      } catch {
        // Ignore malformed payloads.
      }
    };

    socket.onclose = () => {
      socketRef.current = null;
    };

    return () => {
      socket.close();
    };
  }, [projectId, queryClient]);
};
