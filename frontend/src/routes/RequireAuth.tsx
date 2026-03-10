import { Navigate } from "react-router-dom";

import { tokenStore } from "../api/client";
import { useAuth } from "../app/auth";
import { LoadingState } from "../components/LoadingState";

export const RequireAuth = ({ children }: { children: JSX.Element }) => {
  const { user } = useAuth();
  const tokens = tokenStore.getTokens();
  if (tokens && !user) {
    return <LoadingState label="Restoring session" />;
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
};
