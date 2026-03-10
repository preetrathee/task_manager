import { LayoutGrid, ListChecks, Rocket, Settings, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutGrid },
  { to: "/projects", label: "Projects", icon: Rocket },
  { to: "/board", label: "Board", icon: ListChecks },
  { to: "/issues", label: "Issues", icon: ListChecks },
  { to: "/teams", label: "Teams", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
];

export const Sidebar = () => (
  <aside className="flex h-full flex-col gap-6 border-r border-ink-100 bg-white/70 p-6">
    <div>
      <p className="section-title text-2xl text-ink-900">ProofHub</p>
      <p className="text-xs text-ink-400">Jira-grade delivery OS</p>
    </div>
    <nav className="flex flex-col gap-1">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            [
              "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
              isActive ? "bg-ink-900 text-ink-50" : "text-ink-600 hover:bg-ink-100",
            ].join(" ")
          }
        >
          <link.icon className="h-4 w-4" />
          {link.label}
        </NavLink>
      ))}
    </nav>
    <div className="mt-auto rounded-2xl bg-ink-900 p-4 text-ink-50">
      <p className="text-xs uppercase tracking-wide text-ink-200">Sprint Focus</p>
      <p className="mt-2 text-sm font-semibold">Sprint 8 ends in 4 days</p>
      <p className="mt-1 text-xs text-ink-200">12 issues in progress</p>
    </div>
  </aside>
);
