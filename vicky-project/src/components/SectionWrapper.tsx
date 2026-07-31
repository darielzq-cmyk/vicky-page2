"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionWrapper({
  id,
  children,
  className = "",
  eyebrow,
  title,
  subtitle,
  centered = true,
}: SectionWrapperProps) {
  return (
    <section id={id} className={`py-24 md:py-32 px-6 relative ${className}`}>
      <div className="max-w-6xl mx-auto">
        {(eyebrow || title || subtitle) && (
          <div className={`mb-16 md:mb-20 ${centered ? "text-center" : ""}`}>
            {eyebrow && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex items-center gap-3 mb-5 ${centered ? "justify-center" : ""}`}
              >
                <div className="h-px w-8 bg-purple-500/40" />
                <span className="text-xs tracking-[0.3em] text-purple-400/70 uppercase font-medium">
                  {eyebrow}
                </span>
                <div className="h-px w-8 bg-purple-500/40" />
              </motion.div>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-medium leading-[1.2] text-balance"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-4 text-white/40 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
