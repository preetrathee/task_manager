export const LoadingState = ({ label = "Loading" }: { label?: string }) => (
  <div className="flex items-center gap-3 rounded-3xl border border-ink-100 bg-white/70 p-6">
    <div className="h-8 w-8 rounded-full skeleton animate-shimmer" />
    <div>
      <div className="h-3 w-32 rounded-full skeleton animate-shimmer" />
      <div className="mt-2 h-3 w-20 rounded-full skeleton animate-shimmer" />
    </div>
    <span className="ml-auto text-xs text-ink-500">{label}</span>
  </div>
);
