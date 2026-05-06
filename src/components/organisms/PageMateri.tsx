"use client";

import { motion, Variants } from "framer-motion";
import { Headphones, BookOpen, Lightbulb, CheckCircle2 } from "lucide-react";
import NavigationControls from "@/components/molecules/NavigationControls";

interface PageMateriProps {
  onPrev: () => void;
  onNext: () => void;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

const TIPS = [
  { icon: "👀", text: "Fokuskan perhatian pada pembicara atau media audio/video." },
  { icon: "📝", text: "Catat kata kunci atau informasi penting saat menyimak." },
  { icon: "🤔", text: "Pikirkan makna dan isi dari yang sedang disimak." },
  { icon: "❓", text: "Buat pertanyaan dalam pikiranmu tentang isi cerita." },
  { icon: "🔄", text: "Hubungkan informasi baru dengan pengetahuan yang sudah kamu punya." },
];

const TYPES = [
  { label: "Menyimak Intensif", desc: "Menyimak dengan penuh konsentrasi untuk memahami secara mendalam.", num: 1 },
  { label: "Menyimak Ekstensif", desc: "Menyimak secara umum untuk mendapatkan gambaran besar dari isi.", num: 2 },
  { label: "Menyimak Kritis", desc: "Menyimak sambil mengevaluasi dan menilai isi yang didengarkan.", num: 3 },
  { label: "Menyimak Apresiatif", desc: "Menyimak untuk menikmati dan menghargai karya sastra seperti puisi dan cerita.", num: 4 },
];

export default function PageMateri({ onPrev, onNext }: PageMateriProps) {
  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="rounded-[1.5rem] p-4 sm:p-5 text-white relative overflow-hidden"
        style={{
          background: "#0040A1",
          boxShadow: "0 10px 30px rgba(0, 64, 161, 0.2)",
        }}
      >
        <div className="flex items-center justify-between gap-4 relative z-10">
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white truncate">
              Apa itu Menyimak?
            </h1>
            <p className="text-[10px] sm:text-xs font-semibold opacity-85" style={{ color: "#DAE2FF" }}>
              Ayo temukan rahasia mendengarkan dengan cerdas!
            </p>
          </div>

          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/10 border border-white/20 shadow-sm"
          >
            <Headphones size={20} className="text-white" />
          </div>
        </div>
      </motion.div>

      {/* Definition + Types — 2 column */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        {/* Definition */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="lg:col-span-4 rounded-[1.5rem] p-6 flex flex-col"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
            boxShadow: "0 8px 32px var(--glass-shadow)",
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
              style={{ background: "var(--surface-high)", color: "var(--primary)" }}
            >
              <BookOpen size={18} />
            </div>
            <h2 className="font-display text-lg font-bold" style={{ color: "var(--on-surface)" }}>
              Definisi
            </h2>
          </div>

          <div className="space-y-4 flex-1">
            <p className="text-xs font-sans leading-relaxed text-justify" style={{ color: "var(--on-surface-muted)" }}>
              <strong style={{ color: "var(--primary-container)", fontWeight: 700 }}>Menyimak</strong> merupakan suatu proses kegiatan mendengarkan lambang lisan dengan penuh perhatian, pemahaman, apresiasi, serta interpretasi untuk memperoleh informasi, menangkap isi atau pesan serta memahami makna komunikasi yang disampaikan oleh pembicara melalui ujaran atau bahasa lisan.
            </p>
          </div>
        </motion.div>

        {/* Types of Menyimak */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="lg:col-span-6 rounded-[1.5rem] p-6"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
            boxShadow: "0 8px 32px var(--glass-shadow)",
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
              style={{ background: "var(--surface-high)", color: "var(--primary)" }}
            >
              <Lightbulb size={18} />
            </div>
            <h2 className="font-display text-lg font-bold" style={{ color: "var(--on-surface)" }}>
              Jenis-Jenis Menyimak
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TYPES.map((type, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,64,161,0.15)" }}
                className="flex items-start gap-3 p-4 rounded-2xl cursor-default transition-all duration-300"
                style={{
                  background: "var(--surface-low)",
                  border: "1.5px solid var(--glass-border)",
                }}
              >
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md"
                  style={{ background: "linear-gradient(135deg, #0040A1, #0056D2)" }}
                >
                  {type.num}
                </div>
                <div>
                  <p className="text-xs font-black font-display tracking-tight leading-tight" style={{ color: "var(--on-surface)" }}>
                    {type.label}
                  </p>
                  <p className="text-[10px] font-medium font-sans mt-1 leading-relaxed" style={{ color: "var(--on-surface-muted)" }}>
                    {type.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="pt-2">
        <NavigationControls
          onPrev={onPrev}
          onNext={onNext}
          prevLabel="Kembali"
          nextLabel="Lanjut ke Video"
        />
      </motion.div>
    </div>
  );
}
