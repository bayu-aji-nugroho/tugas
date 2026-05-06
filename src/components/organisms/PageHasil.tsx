"use client";

import { motion } from "framer-motion";
import { Trophy, RotateCcw, CheckCircle2, XCircle, BookOpen } from "lucide-react";
import Button from "@/components/atoms/Button";
import Badge from "@/components/atoms/Badge";
import QuestionOption from "@/components/molecules/QuestionOption";
import { QUESTIONS } from "@/data/questions";

interface PageHasilProps {
  answers: Record<number, string>;
  onRetry: () => void;
}

function getScoreLevel(score: number): {
  label: string;
  color: "green" | "blue" | "amber" | "red";
  emoji: string;
  message: string;
} {
  if (score >= 90) return { label: "Sangat Baik", color: "green", emoji: "🏆", message: "Luar biasa! Kamu menyimak cerita dengan sangat baik!" };
  if (score >= 75) return { label: "Baik", color: "blue", emoji: "⭐", message: "Bagus! Kamu sudah memahami cerita dengan baik." };
  if (score >= 60) return { label: "Cukup", color: "amber", emoji: "👍", message: "Cukup baik! Yuk simak lagi ceritanya dengan lebih teliti." };
  return { label: "Perlu Ditingkatkan", color: "red", emoji: "💪", message: "Semangat! Coba simak video ceritanya lagi dan ulangi latihan." };
}

export default function PageHasil({ answers, onRetry }: PageHasilProps) {
  const correct = QUESTIONS.filter((q) => answers[q.id] === q.answer).length;
  const total = QUESTIONS.length;
  const score = Math.round((correct / total) * 100);
  const level = getScoreLevel(score);
  const wrong = total - correct;

  return (
    <div className="space-y-6">
      {/* Score Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[1.5rem] p-5 sm:p-6 text-white relative overflow-hidden"
        style={{
          background: "#0040A1",
          boxShadow: "0 10px 30px rgba(0, 64, 161, 0.2)",
        }}
      >
        <div className="flex items-center justify-between gap-4 relative z-10">
          <div className="flex-1 min-w-0 text-left">
            <p className="font-display text-indigo-100/70 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Hasil Belajar</p>
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              Skor: <span className="text-3xl sm:text-4xl">{score}</span>
              <span className="text-sm opacity-50 font-medium">/100</span>
            </h1>
            <p className="text-xs font-semibold text-indigo-50/90 mt-1 line-clamp-1">
              {level.label} — {level.message}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="text-4xl sm:text-5xl drop-shadow-lg">
              {level.emoji}
            </div>
            <Badge
              color="blue"
              className="px-3 py-1 bg-white/20 text-white border-white/30 backdrop-blur-md text-[10px]"
            >
              Kuis Selesai
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Score Summary Grid - Single Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-3 gap-2 sm:gap-4"
      >
        {[
          { label: "Total", value: total, icon: <BookOpen size={20} strokeWidth={2.5} />, bg: "border-indigo-100 dark:border-indigo-900/30", text: "text-indigo-600 dark:text-indigo-400", accent: "bg-indigo-100 dark:bg-indigo-500/10" },
          { label: "Benar", value: correct, icon: <CheckCircle2 size={20} strokeWidth={2.5} />, bg: "border-emerald-100 dark:border-emerald-900/30", text: "text-emerald-600 dark:text-emerald-400", accent: "bg-emerald-100 dark:bg-emerald-500/10" },
          { label: "Salah", value: wrong, icon: <XCircle size={20} strokeWidth={2.5} />, bg: "border-rose-100 dark:border-rose-900/30", text: "text-rose-600 dark:text-rose-400", accent: "bg-rose-100 dark:bg-rose-500/10" },
        ].map((item, i) => (
          <div key={i} className={`rounded-xl border-2 p-2 sm:p-4 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg glass-card ${item.bg}`} style={{ background: "var(--glass-bg)" }}>
            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl mx-auto flex items-center justify-center mb-1 sm:mb-2 ${item.accent} ${item.text}`}>
              {item.icon}
            </div>
            <p className={`font-display text-lg sm:text-2xl font-bold ${item.text}`}>{item.value}</p>
            <p className={`text-[8px] sm:text-[10px] font-semibold font-sans uppercase tracking-widest ${item.text} opacity-60 mt-0.5`}>{item.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Answer Review */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-[1.5rem] border p-4 sm:p-6 glass-card"
        style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-lg sm:text-xl font-bold flex items-center gap-3" style={{ color: "var(--on-surface)" }}>
            <Trophy size={20} strokeWidth={2.5} className="text-amber-500" />
            Pembahasan Jawaban
          </h2>
          <Badge color="amber" className="hidden xs:flex">Riwayat Belajar</Badge>
        </div>

        <div className="space-y-4">
          {QUESTIONS.map((q, qi) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.answer;

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: qi * 0.05 }}
                className={`rounded-[1.25rem] border p-3 sm:p-4 transition-all duration-300 ${
                  isCorrect 
                    ? "border-emerald-200 bg-white shadow-sm shadow-emerald-100/50" 
                    : "border-rose-200 bg-white shadow-sm shadow-rose-100/50"
                } dark:bg-slate-900/40 dark:border-slate-800`}
              >
                {/* Question Title */}
                <div className="flex items-start gap-3 mb-3">
                  <span
                    className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-lg text-[10px] sm:text-xs font-black font-display flex items-center justify-center shadow-sm ${
                      isCorrect ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                    }`}
                  >
                    {qi + 1}
                  </span>
                  <p className="text-[11px] sm:text-[13px] font-bold text-[var(--on-surface)] font-sans leading-relaxed pt-0.5">
                    {q.text}
                  </p>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const isUserPick = opt.key === userAnswer;
                    const isCorrectOpt = opt.key === q.answer;
                    let correctVal: boolean | null = null;
                    if (isUserPick && isCorrect) correctVal = true;
                    else if (isUserPick && !isCorrect) correctVal = false;
                    else if (!isUserPick && isCorrectOpt) correctVal = true;

                    return (
                      <QuestionOption
                        key={opt.key}
                        optionKey={opt.key}
                        label={opt.label}
                        selected={isUserPick || (isCorrectOpt && !isCorrect)}
                        correct={correctVal}
                        onSelect={() => {}}
                        disabled
                        compact
                      />
                    );
                  })}
                </div>

                {/* Feedback Note */}
                {!isCorrect && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-[10px] sm:text-[11px] font-bold font-sans flex items-start gap-2 shadow-sm"
                  >
                    <span className="flex-shrink-0 text-emerald-600">💡</span>
                    <div className="flex-1">
                      <p className="uppercase text-[8px] tracking-widest text-emerald-700/70 dark:text-emerald-400/70 mb-0.5">Jawaban yang Benar</p>
                      <p className="text-emerald-900 dark:text-emerald-100">
                        <span className="opacity-70">{q.answer}.</span> {q.options.find((o) => o.key === q.answer)?.label}
                      </p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Retry Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex justify-center pb-12"
      >
        <Button onClick={onRetry} variant="secondary" size="lg" className="px-10 py-5 rounded-2xl shadow-xl hover:shadow-indigo-500/10 dark:shadow-indigo-500/5">
          <RotateCcw size={20} className="mr-2" />
          <span className="text-lg">Ulangi Belajar</span>
        </Button>
      </motion.div>
    </div>
  );
}
