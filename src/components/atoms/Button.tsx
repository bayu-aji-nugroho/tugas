"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "success";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
  style?: React.CSSProperties;
}

const variantClasses = {
  primary:
    "bg-[#0040A1] text-white shadow-lg shadow-[#0040A1]/20 hover:bg-[#00307A] active:bg-[#002661]",
  secondary:
    "bg-[var(--surface-low)] text-[var(--primary)] border-2 border-[var(--primary-fixed)] hover:border-[var(--primary)] hover:shadow-md hover:shadow-[var(--primary)]/10 dark:text-[var(--primary)] dark:border-[var(--outline)]",
  ghost: "bg-transparent hover:bg-[var(--surface-low)] text-[var(--primary)]",
  success: "bg-[#059669] text-white shadow-lg shadow-[#059669]/20 hover:bg-[#047857] active:bg-[#065f46]",
};

const sizeClasses = {
  sm: "px-4 py-2 text-[10px] rounded-xl",
  md: "px-6 py-3 text-xs rounded-2xl",
  lg: "px-6 sm:px-10 py-3 sm:py-4 text-sm rounded-[1.25rem]",
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  type = "button",
  style,
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { y: -2, scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      style={style}
      className={`
        font-display font-semibold transition-all duration-300 
        flex items-center justify-center gap-2.5 cursor-pointer
        disabled:opacity-40 disabled:grayscale disabled:cursor-not-allowed
        tracking-tight btn-premium
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
