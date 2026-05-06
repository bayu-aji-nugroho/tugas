"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export default function ProgressBar({
  current,
  total,
  className = "",
}: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-end mb-2">
        <div className="flex flex-col">
          <span className="text-base font-black text-white font-display">
            Soal {current} <span className="font-medium text-sm" style={{ color: "#DAE2FF" }}>/ {total}</span>
          </span>
        </div>
        <span className="text-xl font-black text-white font-display">
          {percentage}<span className="text-xs ml-0.5">%</span>
        </span>
      </div>
      <div className="w-full h-3.5 bg-white/20 rounded-full overflow-hidden border border-white/20 relative p-[2px]">
        <motion.div
          className="h-full rounded-full shadow-lg relative overflow-hidden"
          style={{ background: "#0040A1" }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {/* Animated Shine Effect */}
          <motion.div 
            animate={{ x: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
          />
        </motion.div>
      </div>
    </div>
  );
}
