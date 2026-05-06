"use client";

import { motion } from "framer-motion";

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
  onStepClick?: (index: number) => void;
}

export default function StepIndicator({
  steps,
  currentStep,
  onStepClick,
}: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2 py-2 px-1">
      {steps.map((label, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <div key={index} className="flex items-center gap-1 sm:gap-2">
            <motion.button
              onClick={() => onStepClick?.(index)}
              className={`
                relative flex items-center justify-center rounded-xl font-black text-xs sm:text-sm
                transition-all duration-300 cursor-pointer font-display
                ${isCurrent
                  ? "w-7 h-7 sm:w-10 sm:h-10 text-white shadow-lg z-10"
                  : isCompleted
                    ? "w-6 h-6 sm:w-9 sm:h-9 bg-emerald-500 text-white shadow-md border-transparent"
                    : "w-6 h-6 sm:w-9 sm:h-9 bg-[var(--surface-low)] text-[var(--on-surface-muted)] border border-[var(--glass-border)] shadow-sm"
                }
              `}
              style={isCurrent ? { background: "var(--primary)", boxShadow: "0 4px 12px rgba(0,64,161,0.3)" } : {}}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              title={label}
            >
              {isCompleted ? (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>✓</motion.span>
              ) : (
                index + 1
              )}

              {isCurrent && (
                <motion.div
                  layoutId="active-step-glow"
                  className="absolute inset-0 rounded-xl bg-[#0056D2]/20 animate-pulse -z-10"
                  style={{ filter: "blur(8px)" }}
                />
              )}
            </motion.button>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className="relative w-3 sm:w-8 h-1 bg-[var(--surface-high)] rounded-full overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: isCompleted ? "100%" : "0%" }}
                  className="absolute top-0 left-0 h-full bg-[var(--primary)]"
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
