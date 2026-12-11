import type { ReactNode } from "react";
import { NavHeader } from "./nav-header";

export function StarterShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <NavHeader />
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}
