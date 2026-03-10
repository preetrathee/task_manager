import { Route, Routes } from "react-router-dom";

import { RequireAuth } from "./RequireAuth";
import { AuthLayout } from "../layouts/AuthLayout";
import { AppShell } from "../layouts/AppShell";
import { Board } from "../pages/Board";
import { Dashboard } from "../pages/Dashboard";
import { Issues } from "../pages/Issues";
import { Login } from "../pages/Login";
import { NotFound } from "../pages/NotFound";
import { Projects } from "../pages/Projects";
import { Register } from "../pages/Register";
import { Settings } from "../pages/Settings";
import { Teams } from "../pages/Teams";

export const AppRoutes = () => (
  <Routes>
    <Route
      path="/login"
      element={
        <AuthLayout>
          <Login />
        </AuthLayout>
      }
    />
    <Route
      path="/register"
      element={
        <AuthLayout>
          <Register />
        </AuthLayout>
      }
    />

    <Route
      path="/"
      element={
        <RequireAuth>
          <AppShell>
            <Dashboard />
          </AppShell>
        </RequireAuth>
      }
    />
    <Route
      path="/projects"
      element={
        <RequireAuth>
          <AppShell>
            <Projects />
          </AppShell>
        </RequireAuth>
      }
    />
    <Route
      path="/board"
      element={
        <RequireAuth>
          <AppShell>
            <Board />
          </AppShell>
        </RequireAuth>
      }
    />
    <Route
      path="/issues"
      element={
        <RequireAuth>
          <AppShell>
            <Issues />
          </AppShell>
        </RequireAuth>
      }
    />
    <Route
      path="/teams"
      element={
        <RequireAuth>
          <AppShell>
            <Teams />
          </AppShell>
        </RequireAuth>
      }
    />
    <Route
      path="/settings"
      element={
        <RequireAuth>
          <AppShell>
            <Settings />
          </AppShell>
        </RequireAuth>
      }
    />
    <Route
      path="*"
      element={
        <RequireAuth>
          <AppShell>
            <NotFound />
          </AppShell>
        </RequireAuth>
      }
    />
  </Routes>
);
