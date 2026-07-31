"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Chat from "@/components/Chat";
import Letter from "@/components/Letter";
import AdmireReasons from "@/components/AdmireReasons";
import Counter from "@/components/Counter";
import MusicPlayer from "@/components/MusicPlayer";
import Phrases from "@/components/Phrases";
import Proposal from "@/components/Proposal";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Gallery />
      <Letter />
      <AdmireReasons />
      <Counter />
      <MusicPlayer />
      <Phrases />
      <Proposal />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
