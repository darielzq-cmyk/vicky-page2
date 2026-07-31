"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";
import { MUSIC_CONFIG } from "@/lib/content";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const onLoaded = () => setDuration(audio.duration);
    const onEnded = () => setPlaying(false);
    const onError = () => setHasError(true);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (hasError) return;

    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setHasError(true);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !muted;
    setMuted(!muted);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    audio.currentTime = pct * audio.duration;
  };

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-[#0c0b18] to-[#0a0a0f]">
      <audio ref={audioRef} src={MUSIC_CONFIG.src} preload="metadata" />

      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-purple rounded-2xl p-6 relative overflow-hidden"
        >
          {/* Background ambient */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-transparent pointer-events-none" />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              {/* Album art placeholder */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                <Music size={20} className="text-purple-300" />
                {playing && (
                  <motion.div
                    className="absolute inset-0 bg-purple-500/20"
                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">
                  {MUSIC_CONFIG.title}
                </p>
                <p className="text-white/40 text-sm truncate">
                  {MUSIC_CONFIG.artist}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div
              className="relative h-1 bg-white/10 rounded-full cursor-pointer mb-2 group"
              onClick={handleSeek}
            >
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"
                style={{ width: `${progress}%` }}
              />
              {/* Thumb */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `calc(${progress}% - 6px)` }}
              />
            </div>

            {/* Time */}
            <div className="flex justify-between text-xs text-white/30 mb-6">
              <span>{fmt(currentTime)}</span>
              <span>{duration ? fmt(duration) : "--:--"}</span>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6">
              {/* Mute */}
              <button
                onClick={toggleMute}
                className="text-white/40 hover:text-white/70 transition-colors"
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>

              {/* Play/Pause */}
              <motion.button
                onClick={togglePlay}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                  hasError
                    ? "bg-white/10 cursor-not-allowed"
                    : "bg-purple-600 hover:bg-purple-500 glow-purple"
                }`}
              >
                {playing ? (
                  <Pause size={22} className="text-white" />
                ) : (
                  <Play size={22} className="text-white translate-x-0.5" />
                )}
              </motion.button>

              {/* Spacer */}
              <div className="w-[18px]" />
            </div>

            {/* Error state */}
            {hasError && (
              <p className="text-center text-white/25 text-xs mt-4 italic">
                Agrega tu MP3 en <code className="text-purple-400/40">/public/music/</code>
              </p>
            )}
          </div>
        </motion.div>

        {/* Equalizer bars (decorative, only when playing) */}
        {playing && (
          <div className="flex items-end justify-center gap-1 mt-4 h-5">
            {[4, 7, 5, 8, 6, 9, 5, 7, 4].map((h, i) => (
              <motion.div
                key={i}
                className="w-1 bg-purple-500/40 rounded-full"
                animate={{ height: [h, h + 4, h - 2, h + 6, h] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.08,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
