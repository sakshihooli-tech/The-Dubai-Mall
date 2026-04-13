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
          <h1 className="text-5xl md:text-9xl font-black tracking-tighter leading-none mb-6">
            THE WORLD&apos;S MOST <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
              VISITED DESTINATION.
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-lg md:text-2xl text-foreground/60 max-w-3xl mb-12 font-medium"
        >
          100M+ annual visitors. A global benchmark in retail, luxury, and entertainment. 
          Your brand belongs on the world&apos;s biggest stage.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button className="group relative bg-accent text-background px-12 py-5 rounded-full text-base font-black uppercase tracking-widest overflow-hidden transition-all hover:pr-16">
            <span className="relative z-10 text-black">Explore Opportunities</span>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
              →
            </div>
          </button>
        </motion.div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-12 left-12 z-20 hidden md:block">
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-accent" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-black">Slide 01 — Overview</span>
        </div>
      </div>
    </section>
  );
}
