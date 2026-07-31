"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { ADMIRE_REASONS } from "@/lib/content";

export default function AdmireReasons() {
  return (
    <SectionWrapper
      id="razones"
      className="bg-gradient-to-b from-[#0c0b18] to-[#0a0a0f]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {ADMIRE_REASONS.map((reason, i) => (
          <motion.div
            key={reason.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            className="group relative glass rounded-2xl p-6 hover:border-purple-500/25 hover:bg-purple-500/5 transition-all duration-300 cursor-default overflow-hidden"
          >
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-purple-900/0 group-hover:from-purple-600/5 group-hover:to-purple-900/5 transition-all duration-500 rounded-2xl" />

            {/* Emoji */}
            <div className="text-3xl mb-4 relative">
              <motion.span
                whileHover={{ scale: 1.2, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.4 }}
                className="inline-block"
              >
                {reason.emoji}
              </motion.span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-lg text-white mb-2 group-hover:text-purple-100 transition-colors relative">
              {reason.title}
            </h3>

            {/* Description */}
            <p className="text-white/45 text-sm leading-relaxed relative">
              {reason.description}
            </p>

            {/* Decorative bottom line */}
            <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-purple-500/0 to-transparent group-hover:via-purple-500/30 transition-all duration-500" />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
