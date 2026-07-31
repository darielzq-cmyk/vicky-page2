"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { PROPOSAL_CONTENT } from "@/lib/content";

// Confetti hearts
function FloatingHeart({ delay = 0, x = 0 }: { delay?: number; x?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0, x, scale: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        y: [-20, -150, -280],
        scale: [0, 1.2, 1, 0.6],
        rotate: [0, 15, -10, 5],
      }}
      transition={{ duration: 2.5, delay, ease: "easeOut" }}
      className="absolute bottom-1/3 text-2xl pointer-events-none"
      style={{ left: `${x}%` }}
    >
      💜
    </motion.div>
  );
}

export default function Proposal() {
  const [answered, setAnswered] = useState<"yes" | null>(null);
  const [hearts, setHearts] = useState<{ id: number; x: number; delay: number }[]>([]);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noMoved, setNoMoved] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const launchConfetti = useCallback(async () => {
    // Dynamically import canvas-confetti
    const confetti = (await import("canvas-confetti")).default;

    const colors = ["#a855f7", "#7c3aed", "#c084fc", "#f0a500", "#fce08a", "#ffffff"];

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors,
      gravity: 0.8,
    });

    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { y: 0.5, x: 0.2 },
        colors,
        angle: 60,
      });
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { y: 0.5, x: 0.8 },
        colors,
        angle: 120,
      });
    }, 400);

    // Floating hearts
    const newHearts = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: 10 + Math.random() * 80,
      delay: i * 0.15,
    }));
    setHearts(newHearts);
    setTimeout(() => setHearts([]), 4000);
  }, []);

  const handleYes = () => {
    setAnswered("yes");
    launchConfetti();
  };

  const evadeNo = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const maxX = rect.width - 120;
    const maxY = rect.height - 60;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setNoPos({ x: newX, y: newY });
    setNoMoved((n) => n + 1);
  }, []);

  const getNoLabel = () => {
    if (noMoved === 0) return PROPOSAL_CONTENT.noButton;
    if (noMoved < 3) return "Espera 🙈";
    if (noMoved < 6) return "¡Atrápame! 😄";
    if (noMoved < 10) return "No puedo...";
    return "¡Imposible! 💜";
  };

  return (
    <section
      id="propuesta"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b18] via-[#08041a] to-[#06020f]" />

      {/* Radial light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-purple-900/25 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] rounded-full bg-purple-600/15 blur-[60px] pointer-events-none" />

      {/* Floating hearts container */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <AnimatePresence>
          {hearts.map((h) => (
            <FloatingHeart key={h.id} x={h.x} delay={h.delay} />
          ))}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div ref={containerRef} className="relative z-10 text-center max-w-3xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              {/* Pre-title */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-script text-3xl md:text-4xl text-purple-300 mb-6"
              >
                {PROPOSAL_CONTENT.preTitle}
              </motion.p>

              {/* Main text */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.4 }}
                className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-medium leading-[1.2] mb-8 text-balance"
              >
                {PROPOSAL_CONTENT.title.split("\n").map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </motion.h2>

              {/* Gold divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="w-20 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent mx-auto mb-10"
              />

              {/* The question */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.9 }}
                className="font-serif text-2xl md:text-3xl text-purple-200 italic mb-14"
              >
                {PROPOSAL_CONTENT.question}
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 1.1 }}
                className="relative flex items-center justify-center gap-6"
                style={{ minHeight: 80 }}
              >
                {/* YES button */}
                <motion.button
                  onClick={handleYes}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="relative px-10 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold text-lg shadow-lg glow-purple transition-all duration-300"
                >
                  {PROPOSAL_CONTENT.yesButton}
                  <div className="absolute inset-0 rounded-full bg-white/0 hover:bg-white/5 transition-colors" />
                </motion.button>

                {/* NO button - escapes! */}
                <motion.button
                  onMouseEnter={evadeNo}
                  onTouchStart={evadeNo}
                  onClick={evadeNo}
                  animate={{ x: noPos.x, y: noPos.y }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="px-8 py-4 rounded-full glass border border-white/10 text-white/50 hover:text-white/70 font-medium text-base transition-colors duration-200 cursor-pointer"
                  style={{ touchAction: "none" }}
                >
                  {getNoLabel()}
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            /* YES response */
            <motion.div
              key="yes-response"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-6"
            >
              {/* Heart icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
              >
                <Heart
                  size={64}
                  className="text-purple-400 fill-purple-400"
                />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-medium"
              >
                {PROPOSAL_CONTENT.yesResponse}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-white/50 text-lg font-serif italic"
              >
                {PROPOSAL_CONTENT.yesSubResponse}
              </motion.p>

              {/* Celebration dots */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex gap-3 mt-4"
              >
                {["💜", "✨", "💜", "✨", "💜"].map((e, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      y: [0, -8, 0],
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    className="text-2xl"
                  >
                    {e}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
