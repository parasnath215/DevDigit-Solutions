"use client";

import { SideNav } from "@/components/layout/SideNav";
import { TopNav } from "@/components/layout/TopNav";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { useState } from "react";

export function PageShell({ children }: { children: React.ReactNode }) {
  const [sideNavOpen, setSideNavOpen] = useState(false);
  return (
    <div className="min-h-screen animated-bg relative overflow-hidden">
      <AnimatedBackground />
      <div className="flex h-screen relative z-10">
        <SideNav isOpen={sideNavOpen} onToggle={() => setSideNavOpen(!sideNavOpen)} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopNav />
          <main className="flex-1 overflow-y-auto scroll-smooth">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
