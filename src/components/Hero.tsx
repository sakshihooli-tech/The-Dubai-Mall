"use client";

import { motion } from "framer-motion";
import { ChevronDown, PlayCircle } from "lucide-react";
import VideoBackground from "@/components/VideoBackground";

export default function Hero() {
  return (
    <section id="experience" className="relative h-screen w-full overflow-hidden">
      <VideoBackground
        src="https://cdn.pixabay.com/video/2020/02/05/31956-389724705_large.mp4"
        poster="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80"
        overlayOpacity={0.6}
      />

      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-4"
        >
          <span className="text-accent text-xs md:text-sm font-bold uppercase tracking-[0.5em] mb-2 block">
            The Pinnacle of Lifestyle
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-6">
            NOT A MALL.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
              A GLOBAL DESTINATION.
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-lg md:text-xl text-foreground/60 max-w-2xl mb-12 font-medium"
        >
          100M+ visitors. World-class retail. Unmatched experiences. 
          Discover the heartbeat of Dubai&apos;s commercial landscape.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button className="group relative bg-accent text-background px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest overflow-hidden transition-all hover:pr-12">
            <span className="relative z-10 text-black">Explore Opportunities</span>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
              →
            </div>
          </button>
          
          <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors">
            <PlayCircle size={40} className="text-accent" />
            Watch Overview
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 font-bold">Scroll to Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
        <ChevronDown size={16} className="text-accent animate-bounce" />
      </motion.div>
    </section>
  );
}
