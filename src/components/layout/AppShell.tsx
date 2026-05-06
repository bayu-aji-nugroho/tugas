"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { useLearning, ROUTES } from "@/context/LearningContext";
import { motion, AnimatePresence } from "framer-motion";
import StepIndicator from "@/components/atoms/StepIndicator";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { currentStep, steps, isDarkMode, toggleDarkMode } = useLearning();
  const router = useRouter();
  const pathname = usePathname();

  const goTo = (index: number) => {
    router.push(ROUTES[index]);
  };

  return (
    <div className="min-h-screen transition-colors duration-500">
      <div className="min-h-screen relative overflow-x-hidden transition-colors duration-500" style={{ background: "var(--bg-main)" }}>
        {/* Background Blobs */}
        <div className="bg-blob blob-1" />
        <div className="bg-blob blob-2" />
        <div className="bg-blob blob-3" />

        {/* Top Header */}
        <header
          className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/50 dark:border-white/10 shadow-xl shadow-indigo-500/5"
          style={{
            background: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "rgba(255, 255, 255, 0.88)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-4 justify-between">
              {/* Logo area */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 cursor-pointer flex-shrink-0"
                onClick={() => router.push("/")}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-lg shadow-lg"
                  style={{ background: "#0040A1", boxShadow: "0 4px 16px rgba(0,64,161,0.3)" }}
                >
                  🦆
                </div>
                <div className="hidden sm:block">
                  <p className="font-display text-base font-semibold leading-none" style={{ color: "var(--on-surface)" }}>
                    E-Learn <span style={{ color: "var(--primary-container)" }}>Bahasa</span>
                  </p>
                  <p className="text-[9px] font-semibold uppercase tracking-tighter" style={{ color: "var(--on-surface-muted)" }}>
                    Keterampilan Menyimak • Kelas 3 SD
                  </p>
                </div>
              </motion.div>

              {/* Step indicator */}
              <div className="flex-1 min-w-0 max-w-xl">
                <StepIndicator
                  steps={steps}
                  currentStep={currentStep}
                  onStepClick={(i) => {
                    if (i <= currentStep) goTo(i);
                  }}
                />
              </div>

              {/* Dark Mode Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleDarkMode}
                className="p-2 rounded-xl border shadow-sm transition-colors"
                style={{
                  background: "var(--surface-high)",
                  border: "1px solid var(--glass-border)",
                  color: "var(--primary)",
                }}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
            </div>
          </div>
        </header>

        {/* Spacer for fixed header */}
        <div className="h-[65px]" />

        {/* Main Content with Margin X constraint */}
        <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="border-t py-6" style={{ background: "var(--surface-low)", borderColor: "var(--glass-border)" }}>
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-[10px] font-normal text-slate-500 dark:text-slate-400 text-center sm:text-left">
              &copy; 2026 Media Pembelajaran E-Learning — Bahasa Indonesia Kelas 3 SD
            </p>
            <div className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse delay-75" />
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse delay-150" />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
