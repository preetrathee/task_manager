import { PropsWithChildren } from "react";

export const AuthLayout = ({ children }: PropsWithChildren) => (
  <div className="bg-atmosphere flex min-h-screen items-center justify-center px-6">
    <div className="glass-panel w-full max-w-md rounded-3xl p-8 shadow-card">
      {children}
    </div>
  </div>
);
