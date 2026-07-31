"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SITE_CONFIG } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 bg-[#06020f] border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Heart
              size={16}
              className="text-purple-400 fill-purple-400"
            />
            <span className="font-serif text-white/40 tracking-wide">
              Para {SITE_CONFIG.nickname}
            </span>
            <Heart
              size={16}
              className="text-purple-400 fill-purple-400"
            />
          </div>

          {/* Divider */}
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-purple-700/40 to-transparent" />

          {/* Credit */}
          <p className="text-white/20 text-xs tracking-wide">
            Hecho con mucho cariño, solo para ti.
          </p>

          {/* Gold accent */}
          <p className="text-gold-500/30 text-xs font-script text-lg">
            {SITE_CONFIG.nickname} ❤️
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
