"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { TIMELINE_EVENTS } from "@/lib/content";

export default function Timeline() {
  return (
    <SectionWrapper
      id="historia"
      eyebrow="Nuestra historia"
      title="Un camino que vale la pena recorrer."
      subtitle="Cada momento, una razón más para estar aquí."
      className="bg-gradient-to-b from-[#0a0a0f] via-[#0c0b18] to-[#0a0a0f]"
    >
      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-800/40 to-transparent" />

        {TIMELINE_EVENTS.map((event, index) => {
          const isLeft = index % 2 === 0;

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: isLeft ? -30 : 30, y: 10 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative flex items-start gap-8 mb-16 md:mb-20 ${
                isLeft
                  ? "md:flex-row pl-16 md:pl-0 md:pr-[calc(50%+2rem)]"
                  : "md:flex-row-reverse pl-16 md:pl-[calc(50%+2rem)] md:pr-0"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-2 w-3 h-3 rounded-full bg-purple-500 border-2 border-purple-900 z-10
                  left-[18px] md:left-1/2 md:-translate-x-1/2
                `}
              >
                <div className="absolute inset-0 rounded-full bg-purple-400 animate-ping opacity-30" />
              </div>

              {/* Content card */}
              <div className="flex-1 glass rounded-2xl p-6 md:p-8 hover:border-purple-500/20 transition-all duration-300 group">
                {/* Date label */}
                <span className="text-xs tracking-widest text-purple-400/60 uppercase font-medium mb-3 block">
                  {event.date}
                </span>

                {/* Emoji */}
                <div className="text-2xl mb-3">{event.emoji}</div>

                {/* Title */}
                <h3 className="font-serif text-xl md:text-2xl text-white mb-3 group-hover:text-purple-100 transition-colors">
                  {event.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 leading-relaxed text-sm md:text-base">
                  {event.description}
                </p>

                {/* Gold accent */}
                <div className="mt-5 h-px w-8 bg-gradient-to-r from-gold-400/60 to-transparent" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
