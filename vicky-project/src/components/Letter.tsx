"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { LETTER_CONTENT } from "@/lib/content";

export default function Letter() {
  return (
    <SectionWrapper
      id="carta"
      eyebrow="Una carta para ti"
      title="Palabras desde lo más sincero."
      className="bg-gradient-to-b from-[#0a0a0f] via-[#0c0b18] to-[#0a0a0f]"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mx-auto"
      >
        {/* Paper */}
        <div className="letter-paper rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-200/30 to-transparent" />
          <div className="absolute top-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-t-[40px] border-t-purple-200/20" />

          {/* Ruled lines (decorative) */}
          <div className="absolute inset-x-8 md:inset-x-12 top-24 space-y-8 pointer-events-none" aria-hidden>
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                className="h-px bg-purple-300/10"
              />
            ))}
          </div>

          {/* Letter content */}
          <div className="relative z-10 text-gray-800 dark:text-gray-900">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-serif text-2xl md:text-3xl text-purple-800 mb-8"
            >
              {LETTER_CONTENT.greeting}
            </motion.p>

            {/* Paragraphs */}
            <div className="space-y-5">
              {LETTER_CONTENT.paragraphs.map((paragraph, i) => {
                // Last two paragraphs are closing + signature area
                const isClosing = i >= LETTER_CONTENT.paragraphs.length - 1;
                return (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                    className={`leading-8 ${
                      isClosing
                        ? "text-purple-700 font-medium text-sm"
                        : "text-gray-700 text-[15px] md:text-base"
                    }`}
                  >
                    {paragraph}
                  </motion.p>
                );
              })}
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-10 flex flex-col items-end gap-1"
            >
              <div className="h-px w-24 bg-purple-400/30 mb-3" />
              <p className="font-script text-3xl text-purple-700">
                {LETTER_CONTENT.signature}
              </p>
              <p className="text-xs text-purple-500/60 tracking-wide">
                {LETTER_CONTENT.date}
              </p>
            </motion.div>
          </div>
        </div>

      </motion.div>
    </SectionWrapper>
  );
}
