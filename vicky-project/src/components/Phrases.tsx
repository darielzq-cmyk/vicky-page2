"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ROMANTIC_PHRASES } from "@/lib/content";

export default function Phrases() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % ROMANTIC_PHRASES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 md:py-32 px-6 bg-gradient-to-b from-[#0a0a0f] to-[#0c0b18] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Decorative top */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-purple-500/30" />
          <span className="text-purple-400/40 text-2xl select-none">"</span>
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-purple-500/30" />
        </motion.div>

        {/* Animated phrase */}
        <div className="h-24 md:h-20 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-2xl md:text-3xl lg:text-4xl text-white/80 italic text-balance px-4"
            >
              {ROMANTIC_PHRASES[current]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Dots indicator */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {ROMANTIC_PHRASES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-6 h-1.5 bg-purple-400"
                  : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Frase ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
