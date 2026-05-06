"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

interface LearningContextType {
  answers: Record<number, string>;
  setAnswers: (answers: Record<number, string>) => void;
  currentStep: number;
  steps: string[];
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const LearningContext = createContext<LearningContextType | undefined>(undefined);

export const STEPS = ["Beranda", "Materi", "Video", "Latihan", "Hasil"];
export const ROUTES = ["/", "/materi", "/video", "/latihan", "/hasil"];

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const pathname = usePathname();
  const [currentStep, setCurrentStep] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode === "true") {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", isDarkMode.toString());
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    const index = ROUTES.indexOf(pathname);
    if (index !== -1) {
      setCurrentStep(index);
    }
  }, [pathname]);

  return (
    <LearningContext.Provider value={{ 
      answers, 
      setAnswers, 
      currentStep, 
      steps: STEPS, 
      isDarkMode, 
      toggleDarkMode 
    }}>
      <div className="min-h-screen relative overflow-x-hidden" style={{ background: "var(--bg-main)" }}>
        {children}
      </div>
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (context === undefined) {
    throw new Error("useLearning must be used within a LearningProvider");
  }
  return context;
}
