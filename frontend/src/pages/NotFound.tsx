import { Link } from "react-router-dom";

export const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
    <h2 className="section-title text-3xl text-ink-900">Lost in the backlog</h2>
    <p className="text-sm text-ink-500">We could not locate that page.</p>
    <Link className="rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-ink-50" to="/">
      Return to dashboard
    </Link>
  </div>
);
