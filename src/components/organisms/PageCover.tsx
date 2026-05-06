"use client";

import { motion, Variants } from "framer-motion";
import { BookOpen, Clock, User, Target, ChevronRight } from "lucide-react";
import InfoCard from "@/components/molecules/InfoCard";
import Button from "@/components/atoms/Button";
import { LEARNING_IDENTITY, LEARNING_OBJECTIVES } from "@/data/questions";

interface PageCoverProps {
  onNext: () => void;
}

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function PageCover({ onNext }: PageCoverProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header Banner */}
      <motion.div
        variants={item}
        className="relative rounded-[2rem] overflow-hidden p-6 sm:p-8 text-white shadow-2xl shadow-[#0040A1]/20 relative overflow-hidden"
        style={{
          background: "#0040A1",
          boxShadow: "0 10px 30px rgba(0, 64, 161, 0.2)",
        }}
      >
        {/* Animated background orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-64 h-64 rounded-full -translate-y-24 translate-x-24 blur-3xl"
          style={{ background: "rgba(218, 226, 255, 0.12)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-48 h-48 rounded-full translate-y-20 -translate-x-20 blur-2xl"
          style={{ background: "rgba(0, 86, 210, 0.3)" }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <motion.div
            animate={{
              y: [0, -8, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-5xl flex-shrink-0 drop-shadow-2xl p-5 rounded-[1.5rem] backdrop-blur-sm"
            style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(218,226,255,0.3)" }}
          >
            🦆
          </motion.div>

          <div className="flex-1 text-center sm:text-left">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3"
              style={{ background: "rgba(218,226,255,0.2)", border: "1px solid rgba(218,226,255,0.35)" }}
            >
              <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "#DAE2FF" }}>
                📚 Media Pembelajaran Digital
              </span>
            </div>
            <h1 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-2 tracking-tight text-white">
              Kisah Itik <span style={{ color: "#DAE2FF" }}>Buruk Rupa</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm font-medium" style={{ color: "rgba(218,226,255,0.85)" }}>
              Ayo belajar menyimak cerita fabel dan temukan pesan moral yang berharga!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Identitas Belajar */}
      <motion.div variants={item} className="space-y-3">
        <h2
          className="font-display text-lg font-bold flex items-center gap-3"
          style={{ color: "var(--on-surface)" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "var(--surface-high)", color: "var(--primary)" }}
          >
            <BookOpen size={16} />
          </div>
          Identitas Belajar
        </h2>
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <InfoCard icon={<User size={16} />} label="Kelas" value={LEARNING_IDENTITY.grade} />
          <InfoCard icon={<BookOpen size={16} />} label="Mata Pelajaran" value={LEARNING_IDENTITY.subject} />
          <InfoCard icon={<Target size={16} />} label="Materi" value={LEARNING_IDENTITY.topic} />
          <InfoCard icon={<Clock size={16} />} label="Durasi" value={LEARNING_IDENTITY.duration} />
        </div>
      </motion.div>

      {/* Tujuan Pembelajaran */}
      <motion.div variants={item} className="space-y-3">
        <h2
          className="font-display text-lg font-bold flex items-center gap-3"
          style={{ color: "var(--on-surface)" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "var(--surface-high)", color: "var(--primary)" }}
          >
            <Target size={16} />
          </div>
          Tujuan Pembelajaran
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {LEARNING_OBJECTIVES.map((obj, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -3 }}
              className="flex items-start gap-4 p-5 rounded-[1.5rem] transition-all duration-300 cursor-default hover:shadow-xl"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
                boxShadow: "0 4px 16px var(--glass-shadow)",
              }}
            >
              <span
                className="text-xl flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center shadow-sm"
                style={{ background: "var(--surface-high)", border: "1px solid var(--glass-border)" }}
              >
                {obj.icon}
              </span>
              <div className="flex-1">
                <p
                  className="text-xs font-semibold font-sans leading-relaxed"
                  style={{ color: "var(--on-surface)" }}
                >
                  {obj.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Start Button */}
      <motion.div variants={item} className="flex justify-center pt-4">
        <Button
          onClick={onNext}
          size="lg"
          className="w-full sm:w-auto min-w-[240px]"
        >
          Mulai Petualangan Belajar
          <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
        </Button>
      </motion.div>
    </motion.div>
  );
}
