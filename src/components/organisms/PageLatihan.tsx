"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, ChevronLeft, ChevronRight, SendHorizontal, Timer } from "lucide-react";
import Button from "@/components/atoms/Button";
import ProgressBar from "@/components/atoms/ProgressBar";
import QuestionOption from "@/components/molecules/QuestionOption";
import { QUESTIONS } from "@/data/questions";

interface PageLatihanProps {
  onPrev: () => void;
  onSubmit: (answers: Record<number, string>) => void;
  initialAnswers?: Record<number, string>;
}

export default function PageLatihan({
  onPrev,
  onSubmit,
  initialAnswers = {},
}: PageLatihanProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>(initialAnswers);
  const [direction, setDirection] = useState(1);
  const [timeLeft, setTimeLeft] = useState(20 * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const question = QUESTIONS[currentQ];
  const totalQ = QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const isLast = currentQ === totalQ - 1;

  useEffect(() => {
    if (timeLeft <= 0) {
      onSubmit(answers);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, answers, onSubmit]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleSelect = (key: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: key }));
  };

  const goNext = () => {
    if (currentQ < totalQ - 1) {
      setDirection(1);
      setCurrentQ((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    if (currentQ > 0) {
      setDirection(-1);
      setCurrentQ((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    setShowConfirm(true);
  };

  const handleConfirmSubmit = () => {
    setShowConfirm(false);
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit(answers);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header — consistent style */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[1.5rem] p-4 sm:p-5 text-white relative overflow-hidden"
        style={{
          background: "#0040A1",
          boxShadow: "0 10px 30px rgba(0, 64, 161, 0.2)",
        }}
      >
        <div className="flex items-center justify-between gap-4 relative z-10">
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white truncate">
              Kuis
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className={`backdrop-blur-md rounded-xl px-3 py-1.5 text-center shadow-sm min-w-[80px] ${timeLeft < 60 ? "animate-pulse" : ""
                }`}
              style={{
                background: timeLeft < 60 ? "rgba(220,38,38,0.3)" : "rgba(218,226,255,0.12)",
                border: timeLeft < 60 ? "1px solid rgba(220,38,38,0.5)" : "1px solid rgba(218,226,255,0.18)",
              }}
            >
              <p className="font-display text-sm sm:text-base font-bold leading-none flex items-center justify-center gap-1.5 text-white">
                <Timer size={14} />
                {formatTime(timeLeft)}
              </p>
            </div>

            <div
              className="backdrop-blur-md rounded-xl px-3 py-1.5 text-center shadow-sm min-w-[70px]"
              style={{ background: "rgba(218,226,255,0.12)", border: "1px solid rgba(218,226,255,0.18)" }}
            >
              <p className="font-display text-sm sm:text-base font-black leading-none text-white">
                {answeredCount}/{totalQ}
              </p>
            </div>

            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/10 border border-white/20"
            >
              <ClipboardList size={20} className="text-white" />
            </div>
          </div>
        </div>
        <div className="mt-3">
          <ProgressBar current={answeredCount} total={totalQ} />
        </div>
      </motion.div>

      {/* Main quiz area — responsive */}
      <div className="grid grid-cols-1 md:grid-cols-10 gap-6 items-start">
        {/* Question List - Mobile: Single Row | Tablet/Desktop: Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-3 lg:col-span-3 rounded-[1.5rem] p-4 flex md:flex-col items-center md:items-stretch gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(8px)",
            border: "1px solid var(--glass-border)",
            maxHeight: "calc(100vh - 200px)",
          }}
        >
          <p
            className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap px-2 md:px-0 md:pb-2 md:border-r-0 md:border-b border-dashed text-center"
            style={{ color: "var(--primary-container)", borderColor: "var(--glass-border)" }}
          >
            Soal
          </p>
          <div className="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-2 pb-0.5 md:pb-0 md:pt-3">
            {QUESTIONS.map((q, i) => (
              <button
                key={q.id}
                onClick={() => {
                  setDirection(i > currentQ ? 1 : -1);
                  setCurrentQ(i);
                }}
                className="w-10 md:w-full aspect-square flex-shrink-0 rounded-xl text-xs font-bold font-display transition-all duration-300 flex items-center justify-center border-2"
                style={{
                  background: i === currentQ
                    ? "#0040A1"
                    : answers[q.id]
                      ? "rgba(0, 64, 161, 0.1)"
                      : "var(--surface-low)",
                  borderColor: i === currentQ
                    ? "#0040A1"
                    : answers[q.id]
                      ? "rgba(0, 64, 161, 0.2)"
                      : "var(--glass-border)",
                  color: i === currentQ
                    ? "white"
                    : answers[q.id]
                      ? "var(--primary)"
                      : "var(--on-surface-muted)",
                  transform: i === currentQ ? "scale(1.05)" : undefined,
                  boxShadow: i === currentQ ? "0 4px 12px rgba(0,64,161,0.3)" : undefined,
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Question Area */}
        <div className="md:col-span-7 lg:col-span-7 space-y-4">
          <div className="overflow-hidden relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentQ}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[1.5rem] p-5 sm:p-8"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid var(--glass-border)",
                  boxShadow: "0 8px 32px var(--glass-shadow)",
                }}
              >
                {/* Question */}
                <div className="flex items-center gap-4 mb-6">
                  <span
                    className="flex-shrink-0 w-10 h-10 rounded-xl text-white text-lg font-bold font-display flex items-center justify-center"
                    style={{ background: "#0040A1", boxShadow: "0 4px 12px rgba(0,64,161,0.3)" }}
                  >
                    {currentQ + 1}
                  </span>
                  <p className="text-xs md:text-sm font-semibold leading-relaxed" style={{ color: "var(--on-surface)" }}>
                    {QUESTIONS[currentQ].text}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {QUESTIONS[currentQ].options.map((opt) => (
                    <QuestionOption
                      key={opt.key}
                      optionKey={opt.key}
                      label={opt.label}
                      selected={answers[QUESTIONS[currentQ].id] === opt.key}
                      onSelect={handleSelect}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Controls — Moved outside grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="pt-2"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <Button
            variant="secondary"
            onClick={currentQ === 0 ? onPrev : goPrev}
            size="md"
            className="w-full sm:w-auto"
          >
            <ChevronLeft size={18} />
            {currentQ === 0 ? "Kembali" : "Sebelumnya"}
          </Button>

          <div className="flex gap-3 w-full sm:w-auto">
            {!isLast && (
              <Button
                variant="primary"
                onClick={goNext}
                size="md"
                className="flex-1 sm:flex-none sm:min-w-[180px]"
              >
                Soal Berikutnya
                <ChevronRight size={18} />
              </Button>
            )}

            <Button
              variant={answeredCount === totalQ ? "success" : "primary"}
              onClick={handleSubmit}
              size="md"
              className="flex-1 sm:flex-none sm:min-w-[220px]"
            >
              Kumpulkan Jawaban
              <SendHorizontal size={18} />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Popups */}
      <AnimatePresence>
        {/* Confirmation Popup */}
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <div className="w-16 h-16 bg-[var(--surface-low)] rounded-full flex items-center justify-center mx-auto mb-6">
                <SendHorizontal className="text-[var(--primary)]" size={32} />
              </div>
              <h2 className="text-2xl font-black text-[var(--on-surface)] mb-2 font-display text-center">
                Kumpulkan Jawaban?
              </h2>
              <p className="text-[var(--on-surface-muted)] font-medium text-center mb-8">
                Pastikan semua soal telah dijawab dengan benar sebelum mengumpulkan.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setShowConfirm(false)}
                  className="flex-1"
                >
                  Batal
                </Button>
                <Button
                  variant="success"
                  onClick={handleConfirmSubmit}
                  className="flex-1"
                >
                  Ya, Kumpulkan
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Success Processing Popup */}
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl text-center border border-slate-200 dark:border-slate-800"
            >
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/30">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="text-white text-4xl"
                >
                  ✓
                </motion.span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 font-display">
                Berhasil!
              </h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                Jawaban kamu sedang dikumpulkan. Menuju halaman hasil...
              </p>
              <div className="mt-8 flex justify-center">
                <div className="w-12 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: "linear" }}
                    className="h-full bg-emerald-500"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
