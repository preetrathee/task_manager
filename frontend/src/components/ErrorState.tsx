import { AlertTriangle } from "lucide-react";

export const ErrorState = ({ title, message }: { title: string; message: string }) => (
  <div className="flex items-center gap-4 rounded-3xl border border-red-100 bg-red-50 p-6 text-red-700">
    <AlertTriangle className="h-6 w-6" />
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="text-xs">{message}</p>
    </div>
  </div>
);
