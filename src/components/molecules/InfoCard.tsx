import { ReactNode } from "react";

interface InfoCardProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export default function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <div
      className="flex items-center gap-4 rounded-[1.25rem] p-3.5 border border-[#DAE2FF] dark:border-[#545878] hover:border-[#0056D2] dark:hover:border-[#ADC6FF] transition-all duration-300 hover:shadow-xl hover:shadow-[#0040A1]/8 group cursor-default"
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="w-11 h-11 rounded-xl bg-[var(--surface-low)] flex items-center justify-center flex-shrink-0 text-[var(--primary)] group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-300 shadow-sm border border-[var(--glass-border)]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-[var(--primary)] uppercase tracking-widest font-display mb-0.5">
          {label}
        </p>
        <p className="text-xs font-semibold text-[var(--on-surface)] font-sans leading-tight truncate">
          {value}
        </p>
      </div>
    </div>
  );
}
