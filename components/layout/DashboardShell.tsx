import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

type DashboardShellProps = {
  children: ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-surface-primary text-text-primary">
      <Sidebar />
      <div className="min-h-screen lg:pl-64">{children}</div>
    </div>
  );
}
