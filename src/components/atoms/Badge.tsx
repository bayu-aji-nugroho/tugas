import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  color?: "blue" | "green" | "amber" | "red" | "purple";
  className?: string;
}

const colorClasses = {
  blue: "bg-[#0040A1]/10 text-[#0040A1] border border-[#0040A1]/20",
  green: "bg-emerald-100/50 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30",
  amber: "bg-amber-100/50 text-amber-900 dark:text-amber-200 border border-amber-500/30",
  red: "bg-rose-100/50 text-rose-800 dark:text-rose-300 border border-rose-500/30",
  purple: "bg-violet-100/50 text-violet-800 dark:text-violet-300 border border-violet-500/30",
};

export default function Badge({
  children,
  color = "blue",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 
        rounded-full text-xs font-semibold uppercase tracking-wider font-sans
        shadow-sm transition-all duration-300 hover:scale-105
        ${colorClasses[color]}
        ${className}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full bg-current opacity-60 animate-pulse`} />
      {children}
    </span>
  );
}
