import * as React from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { AppToaster } from "./AppToaster";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="lg:pl-[var(--sidebar-width)]">
        <Header onMenu={() => setMobileOpen(true)} />
        <div className="mx-auto max-w-[1400px] p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
      <AppToaster />
    </div>
  );
}
