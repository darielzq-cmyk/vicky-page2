"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { START_DATE, COUNTER_CONFIG } from "@/lib/content";

function useCountUp(target: number, duration = 2000, active = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active || target === 0) return;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, active]);

  return count;
}

export default function Counter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [days, setDays] = useState(0);
  const [months, setMonths] = useState(0);
  const [years, setYears] = useState(0);

  useEffect(() => {
    const start = new Date(START_DATE);
    const now = new Date();
    const diffMs = now.getTime() - start.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    const y = now.getFullYear() - start.getFullYear();
    const m =
      y * 12 + (now.getMonth() - start.getMonth());

    setDays(totalDays);
    setMonths(m);
    setYears(y);
  }, []);

  const animatedDays = useCountUp(days, 1800, inView);
  const animatedMonths = useCountUp(months, 1400, inView);
  const animatedYears = useCountUp(years, 1000, inView);

  const stats = [
    { value: animatedYears, label: "años" },
    { value: animatedMonths, label: "meses" },
    { value: animatedDays, label: "días" },
  ];

  return (
    <SectionWrapper
      id="contador"
      eyebrow="El tiempo"
      className="bg-gradient-to-b from-[#0a0a0f] to-[#0c0b18] relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-purple-900/15 blur-[100px] rounded-full pointer-events-none" />

      <div ref={ref} className="max-w-3xl mx-auto text-center relative z-10">
        {/* Numbers */}
        <div className="flex items-end justify-center gap-6 md:gap-12 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-2"
            >
              <span className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium gradient-text-purple tabular-nums">
                {String(stat.value).padStart(stat.label === "años" ? 1 : 2, "0")}
              </span>
              <span className="text-xs md:text-sm tracking-widest text-white/30 uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent mx-auto mb-8"
        />

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-serif text-xl md:text-2xl text-white/70 italic"
        >
          {COUNTER_CONFIG.label}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-3 text-sm text-white/30"
        >
          {COUNTER_CONFIG.sublabel}
        </motion.p>

        {/* Edit hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-8 text-xs text-white/20 italic"
        >
          Fecha de inicio en <code className="text-purple-400/40">START_DATE</code> en content.ts
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
