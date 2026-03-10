import { Card } from "../components/Card";

export const Settings = () => (
  <section className="space-y-6">
    <div>
      <p className="text-xs uppercase tracking-wide text-ink-400">Controls</p>
      <h2 className="section-title text-2xl text-ink-900">Workspace settings</h2>
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="space-y-3">
        <h3 className="text-lg font-semibold text-ink-900">Security</h3>
        <p className="text-sm text-ink-600">Enforce MFA, session durations, and access reviews.</p>
        <button className="rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700">
          Configure security
        </button>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-lg font-semibold text-ink-900">Notifications</h3>
        <p className="text-sm text-ink-600">Route alerts to Slack, email, and mobile pushes.</p>
        <button className="rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700">
          Manage channels
        </button>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-lg font-semibold text-ink-900">Billing</h3>
        <p className="text-sm text-ink-600">Seat usage and plan controls with audit trails.</p>
        <button className="rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700">
          View billing
        </button>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-lg font-semibold text-ink-900">Compliance</h3>
        <p className="text-sm text-ink-600">Export audit trails and manage retention.</p>
        <button className="rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700">
          Open compliance
        </button>
      </Card>
    </div>
  </section>
);
