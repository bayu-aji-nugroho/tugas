"use client";

import { LearningProvider } from "@/context/LearningContext";
import AppShell from "@/components/layout/AppShell";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <LearningProvider>
      <AppShell>
        {children}
      </AppShell>
    </LearningProvider>
  );
}
