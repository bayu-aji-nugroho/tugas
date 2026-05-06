"use client";

import { motion } from "framer-motion";

interface QuestionOptionProps {
  optionKey: string;
  label: string;
  selected: boolean;
  correct?: boolean | null;
  onSelect: (key: string) => void;
  disabled?: boolean;
  compact?: boolean;
}

export default function QuestionOption({
  optionKey,
  label,
  selected,
  correct = null,
  onSelect,
  disabled = false,
  compact = false,
}: QuestionOptionProps) {
  const isReviewed = correct !== null;

  const getStyle = (): React.CSSProperties => {
    if (!isReviewed) {
      return selected
        ? { background: "#0040A1", borderColor: "#0056D2", color: "white", boxShadow: "0 8px 24px rgba(0,64,161,0.3)", zIndex: 10 }
        : { background: "var(--glass-bg)", borderColor: "var(--glass-border)", color: "var(--on-surface)", backdropFilter: "blur(8px)" };
    }
    if (correct === true) return { background: "#059669", borderColor: "#059669", color: "white", boxShadow: "0 6px 20px rgba(5,150,105,0.25)" };
    if (correct === false && selected) return { background: "#ef4444", borderColor: "#ef4444", color: "white", boxShadow: "0 6px 20px rgba(239,68,68,0.25)" };
    return { background: "var(--surface-low)", borderColor: "var(--glass-border)", color: "var(--on-surface-muted)" };
  };

  const getKeyStyle = (): React.CSSProperties => {
    if (!isReviewed) {
      return selected
        ? { background: "rgba(255,255,255,0.2)", color: "white" }
        : { background: "var(--surface-high)", color: "var(--primary)" };
    }
    if (correct === true) return { background: "rgba(255,255,255,0.2)", color: "white" };
    if (correct === false && selected) return { background: "rgba(255,255,255,0.2)", color: "white" };
    return { background: "var(--surface-high)", color: "var(--on-surface)" };
  };

  return (
    <motion.button
      onClick={() => !disabled && onSelect(optionKey)}
      disabled={disabled}
      whileHover={disabled ? {} : { x: 4, scale: 1.01 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      className={`
        w-full flex items-center gap-3 ${compact ? "px-3 py-2 sm:py-2.5" : "px-5 py-4"} rounded-2xl 
        border-2 transition-all duration-300 text-left
        disabled:cursor-not-allowed font-sans group
        ${!isReviewed && !selected ? "hover:border-[#0056D2] hover:shadow-xl hover:shadow-[#0040A1]/5" : ""}
      `}
      style={getStyle()}
    >
      <span
        className={`flex-shrink-0 ${compact ? "w-6 h-6 rounded-md text-[10px]" : "w-8 h-8 rounded-lg text-sm"} flex items-center justify-center font-bold font-display transition-all duration-300 shadow-sm group-hover:scale-105`}
        style={getKeyStyle()}
      >
        {optionKey}
      </span>
      <span className={`font-semibold ${compact ? "text-[10px] md:text-[11px]" : "text-[11px] md:text-[13px]"} leading-snug flex-1`}>{label}</span>
      {isReviewed && correct === true && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`flex-shrink-0 ${compact ? "w-6 h-6 text-sm" : "w-8 h-8 text-lg"} rounded-full bg-white/20 flex items-center justify-center text-white font-black`}
        >
          ✓
        </motion.span>
      )}
      {isReviewed && correct === false && selected && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`flex-shrink-0 ${compact ? "w-6 h-6 text-sm" : "w-8 h-8 text-lg"} rounded-full bg-white/20 flex items-center justify-center text-white font-black`}
        >
          ✕
        </motion.span>
      )}
    </motion.button>
  );
}
