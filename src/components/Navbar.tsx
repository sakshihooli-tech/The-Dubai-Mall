"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-8 px-8 md:px-12 bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="group">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-foreground group-hover:text-accent transition-colors">
              THE DUBAI MALL
            </span>
            <span className="text-[10px] uppercase tracking-[0.5em] text-accent font-bold">
              Interactive Sales Experience
            </span>
          </motion.div>
        </Link>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-8"
        >
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Leasing Hotline</span>
            <span className="text-sm font-black text-white hover:text-accent transition-colors">+971 4 362 7500</span>
          </div>
          <button className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-accent transition-all ring-offset-background focus:ring-2 focus:ring-accent">
            Partner With Us
          </button>
        </motion.div>
      </div>
    </nav>
  );
}
