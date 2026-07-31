"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ImageOff } from "lucide-react";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";
import { GALLERY_IMAGES } from "@/lib/content";

type GalleryImage = (typeof GALLERY_IMAGES)[number];

function ImagePlaceholder({ caption }: { caption: string }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-purple-900/10">
      <ImageOff size={28} className="text-purple-500/40" />
      <span className="text-xs text-white/30 text-center px-3 leading-relaxed">
        {caption}
        <br />
        <span className="text-purple-400/40">Reemplaza en /public/images/</span>
      </span>
    </div>
  );
}

export default function Gallery() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const [imgError, setImgError] = useState<Record<number, boolean>>({});

  const handleImageError = (id: number) => {
    setImgError((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <SectionWrapper
      id="galeria"
      eyebrow="Galería"
      title="Momentos que atesoro."
      subtitle="Cada foto cuenta algo que las palabras no alcanzan."
      className="bg-gradient-to-b from-[#0a0a0f] to-[#0c0b18]"
    >
      {/* Masonry grid */}
      <div className="columns-2 md:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-xl aspect-[3/4]"
            onClick={() => setSelected(img)}
          >
            {imgError[img.id] ? (
              <ImagePlaceholder caption={img.caption} />
            ) : (
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                onError={() => handleImageError(img.id)}
              />
            )}

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Caption + icon */}
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white text-sm font-medium">{img.caption}</p>
            </div>
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-8 h-8 rounded-full glass flex items-center justify-center">
                <ZoomIn size={14} className="text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelected(null)}
          >
            {/* Blurred backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors z-10 flex items-center gap-2 text-sm"
              >
                <X size={16} />
                Cerrar
              </button>

              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden glass border border-white/10">
                {imgError[selected.id] ? (
                  <ImagePlaceholder caption={selected.caption} />
                ) : (
                  <Image
                    src={selected.src}
                    alt={selected.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover"
                    onError={() => handleImageError(selected.id)}
                  />
                )}
              </div>

              {/* Caption */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-4 text-center"
              >
                <p className="font-serif text-lg text-white/80 italic">
                  {selected.caption}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
