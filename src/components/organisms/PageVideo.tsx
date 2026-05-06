"use client";

import { motion } from "framer-motion";
import { Play, Volume2, AlertCircle, CheckCircle2 } from "lucide-react";
import NavigationControls from "@/components/molecules/NavigationControls";
import { YOUTUBE_VIDEO_ID } from "@/data/questions";

interface PageVideoProps {
  onPrev: () => void;
  onNext: () => void;
}

const WATCH_TIPS = [
  "Simak cerita dari awal hingga akhir dengan penuh perhatian.",
  "Perhatikan nama-nama tokoh dan kejadian penting dalam cerita.",
  "Catat dalam pikiranmu: siapa, apa, di mana, dan mengapa.",
  "Pikirkan pesan apa yang ingin disampaikan cerita ini.",
];

export default function PageVideo({ onPrev, onNext }: PageVideoProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-[1.5rem] p-4 sm:p-5 text-white relative overflow-hidden"
        style={{
          background: "#0040A1",
          boxShadow: "0 10px 30px rgba(0, 64, 161, 0.2)",
        }}
      >
        <div className="flex items-center justify-between gap-4 relative z-10">
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white truncate">
              Bioskop Cerita
            </h1>
            <p className="text-[10px] sm:text-xs font-medium opacity-85" style={{ color: "#DAE2FF" }}>
              🦆 Saksikan Kisah Itik Buruk Rupa
            </p>
          </div>

          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/10 border border-white/20 shadow-sm"
          >
            <Play size={20} className="text-white fill-white" />
          </div>
        </div>
      </motion.div>

      {/* Desktop Grid Layout: Video Left (2/3), Info Right (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        {/* Video Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 space-y-4"
        >
          <div
            className="rounded-[2.5rem] overflow-hidden w-full"
            style={{
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              boxShadow: "0 20px 60px rgba(0,64,161,0.12)",
            }}
          >
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?si=ZiXOL1SitQYB6Msj&rel=0&modestbranding=1`}
                title="Kisah Itik Buruk Rupa - Cerita Fabel Anak"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div
              className="px-6 py-4 flex items-center gap-3"
              style={{
                borderTop: "1px solid var(--glass-border)",
                background: "var(--surface-low)",
              }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "var(--surface-high)", color: "var(--primary)" }}
              >
                <Volume2 size={16} />
              </div>
              <p className="text-xs sm:text-sm font-semibold font-sans" style={{ color: "var(--on-surface-muted)" }}>
                Gunakan headphone agar cerita terdengar lebih jelas! 🎧
              </p>
            </div>
          </div>
        </motion.div>

        {/* Info Column (1/3) */}
        <div className="lg:col-span-1 space-y-5">
          {/* Watch Tips */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-[2rem] p-6"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(16px)",
              border: "1px solid var(--glass-border)",
              boxShadow: "0 8px 32px var(--glass-shadow)",
            }}
          >
            <h3
              className="font-display text-lg font-bold mb-5 flex items-center gap-3"
              style={{ color: "var(--on-surface)" }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center shadow-sm"
                style={{ background: "var(--surface-high)", color: "var(--primary)" }}
              >
                <CheckCircle2 size={18} />
              </div>
              Fokus Utama
            </h3>
            <div className="space-y-4">
              {WATCH_TIPS.map((tip, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3 p-2 rounded-xl transition-all cursor-default"
                >
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center shadow-sm"
                    style={{
                      background: "linear-gradient(135deg, #0040A1, #0056D2)",
                      color: "white",
                    }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-xs font-semibold font-sans leading-relaxed pt-1" style={{ color: "var(--on-surface-muted)" }}>
                    {tip}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Challenge Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="rounded-[2rem] p-6"
            style={{
              background: "linear-gradient(135deg, rgba(255,171,0,0.08), rgba(255,140,0,0.06))",
              border: "1.5px solid rgba(255,171,0,0.25)",
              boxShadow: "0 8px 24px rgba(255,171,0,0.08)",
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0"
                style={{
                  background: "rgba(255,171,0,0.12)",
                  border: "1px solid rgba(255,171,0,0.3)",
                  color: "#E07800",
                }}
              >
                <AlertCircle size={24} />
              </div>
              <div>
                <p className="font-bold text-base font-display mb-1" style={{ color: "#7A4500" }}>
                  <span className="dark:text-amber-200">Siap Tantangan? 🎯</span>
                </p>
                <p className="text-[11px] font-semibold font-sans leading-relaxed" style={{ color: "#A05800" }}>
                  <span className="dark:text-amber-300">
                    Tonton sampai habis ya! Ada{" "}
                    <span className="font-bold" style={{ color: "#E07800" }}>10 soal seru</span>{" "}
                    menantimu setelah ini.
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="pt-2"
      >
        <NavigationControls
          onPrev={onPrev}
          onNext={onNext}
          prevLabel="Kembali"
          nextLabel="Mulai Latihan Soal"
        />
      </motion.div>
    </div>
  );
}
