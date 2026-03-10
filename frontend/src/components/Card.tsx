import { PropsWithChildren } from "react";

import { cn } from "../lib/utils";

export const Card = ({ className, children }: PropsWithChildren<{ className?: string }>) => (
  <div className={cn("glass-panel rounded-3xl p-6 shadow-card", className)}>{children}</div>
);
