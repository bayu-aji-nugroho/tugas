"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/atoms/Button";

interface NavigationControlsProps {
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  showPrev?: boolean;
  showNext?: boolean;
  nextDisabled?: boolean;
  className?: string;
}

export default function NavigationControls({
  onPrev,
  onNext,
  prevLabel = "Sebelumnya",
  nextLabel = "Selanjutnya",
  showPrev = true,
  showNext = true,
  nextDisabled = false,
  className = "",
}: NavigationControlsProps) {
  return (
    <div className={`flex items-center justify-between gap-4 py-6 mt-8 border-t ${className}`} style={{ borderColor: "var(--glass-border)" }}>
      <div className="flex-1">
        {showPrev && onPrev && (
          <Button variant="secondary" onClick={onPrev} size="md" className="group">
            <ChevronLeft size={18} className="transition-transform group-hover:-translate-x-1" />
            <span className="font-bold">{prevLabel}</span>
          </Button>
        )}
      </div>
      
      <div className="flex-1 flex justify-end">
        {showNext && onNext && (
          <Button
            variant="primary"
            onClick={onNext}
            size="md"
            disabled={nextDisabled}
            className="group"
          >
            <span className="font-bold">{nextLabel}</span>
            <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Button>
        )}
      </div>
    </div>
  );
}
