export const EmptyState = ({ title, message }: { title: string; message: string }) => (
  <div className="rounded-3xl border border-dashed border-ink-200 bg-white/60 p-10 text-center">
    <h3 className="section-title text-xl text-ink-900">{title}</h3>
    <p className="mt-2 text-sm text-ink-600">{message}</p>
  </div>
);
