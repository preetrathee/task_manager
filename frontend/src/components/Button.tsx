import { ButtonHTMLAttributes } from "react";

import { cn } from "../lib/utils";

export const Button = ({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
      "bg-ink-900 text-ink-50 hover:bg-ink-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-aurora-500",
      "disabled:cursor-not-allowed disabled:opacity-60",
      className
    )}
    {...props}
  />
);
