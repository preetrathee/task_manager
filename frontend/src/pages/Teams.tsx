import { Card } from "../components/Card";

const members = [
  { name: "Ava Solis", role: "Workspace Admin", focus: "Platform" },
  { name: "Kai Rivera", role: "Project Manager", focus: "Delivery" },
  { name: "Zara Malik", role: "QA", focus: "Automation" },
];

export const Teams = () => (
  <section className="space-y-6">
    <div>
      <p className="text-xs uppercase tracking-wide text-ink-400">Directory</p>
      <h2 className="section-title text-2xl text-ink-900">Team roster</h2>
    </div>
    <div className="grid gap-6 md:grid-cols-3">
      {members.map((member) => (
        <Card key={member.name} className="space-y-3">
          <div className="h-12 w-12 rounded-2xl bg-aurora-100 text-aurora-700 flex items-center justify-center text-lg font-semibold">
            {member.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </div>
          <div>
            <p className="text-sm font-semibold text-ink-900">{member.name}</p>
            <p className="text-xs text-ink-500">{member.role}</p>
          </div>
          <p className="text-xs text-ink-500">Focus: {member.focus}</p>
        </Card>
      ))}
    </div>
  </section>
);
