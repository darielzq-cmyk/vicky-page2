"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

// ============================================================
// CHAT / CONVERSACIÓN
// Coloca tu captura de WhatsApp en /public/images/chat.jpg
// (o .png) y actualiza el nombre aquí:
const CHAT_IMAGE_SRC = "/images/chat.jpg"; // ← CAMBIA si usas otro nombre
// ============================================================

export default function Chat() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [imgError, setImgError] = useState(false);

  return (
    <SectionWrapper
      id="conversacion"
      eyebrow="Nuestra conversación"
      title="Aqui fue cuando empezamos a hablar por whats"
      className="bg-gradient-to-b from-[#0c0b18] to-[#0a0a0f]"
    >
      <div ref={ref} className="max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Phone frame */}
          <div className="rounded-[2.5rem] overflow-hidden border-2 border-white/10 shadow-2xl shadow-purple-900/30 bg-[#0d0d1a]">
            {/* Status bar */}
            <div className="bg-[#0a0a14] px-4 py-2 flex items-center justify-between text-white text-xs">
              <span className="font-medium">9:14</span>
              <div className="flex items-center gap-1.5 text-white/70">
                <span>●●●</span>
              </div>
            </div>

            {/* WhatsApp header */}
            <div className="bg-[#1a1625] px-4 py-3 flex items-center gap-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold text-sm">V</span>
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Vicky 💜</p>
                <p className="text-green-400 text-xs">en línea</p>
              </div>
            </div>

            {/* Image area */}
            <div className="bg-[#0d0d1a] min-h-[380px] flex items-center justify-center">
              {imgError ? (
                /* Placeholder when no image */
                <div className="flex flex-col items-center gap-4 py-16 px-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-purple-900/30 flex items-center justify-center">
                    <ImagePlus size={28} className="text-purple-400/60" />
                  </div>
                  <div>
                    <p className="text-white/40 text-sm mb-1">
                      Agrega tu captura de pantalla
                    </p>
                    <p className="text-purple-400/40 text-xs">
                      /public/images/chat.jpg
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative w-full">
                  <Image
                    src={CHAT_IMAGE_SRC}
                    alt="Nuestra conversación de WhatsApp"
                    width={400}
                    height={600}
                    className="w-full h-auto object-contain"
                    onError={() => setImgError(true)}
                  />
                </div>
              )}
            </div>

            {/* Home indicator */}
            <div className="bg-[#0a0a14] flex justify-center py-2">
              <div className="w-24 h-1 rounded-full bg-white/20" />
            </div>
          </div>

          {/* Glow */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-8 bg-purple-700/30 blur-2xl rounded-full" />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
