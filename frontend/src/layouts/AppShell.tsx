import { PropsWithChildren } from "react";

import { Sidebar } from "../components/Sidebar";
import { Topbar } from "../components/Topbar";
import { useActiveContext } from "../hooks/useActiveContext";
import { useRealtime } from "../hooks/useRealtime";

export const AppShell = ({ children }: PropsWithChildren) => {
  const { projectId } = useActiveContext();
  useRealtime(projectId);

  return (
    <div className="bg-atmosphere min-h-screen">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="flex flex-col gap-8 p-6 md:p-10">
          <Topbar />
          <div className="animate-floatIn space-y-8">{children}</div>
        </main>
      </div>
    </div>
  );
};
