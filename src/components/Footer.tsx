"use client";

import { motion } from "framer-motion";
import { Globe, Users, Share2, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative h-screen w-full flex items-center justify-center bg-secondary overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
      
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-accent text-sm font-bold uppercase tracking-[0.5em] mb-8 block">Final Opportunity</span>
          <h2 className="text-5xl md:text-[8rem] font-black mb-12 tracking-tighter leading-[0.9] uppercase">
            BE PART OF THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-accent to-white">
              DESTINATION
            </span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-8">
            <button className="bg-accent text-background px-16 py-8 rounded-full text-base font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(212,175,55,0.3)]">
              Lease Now
            </button>
            <button className="border-2 border-white/20 hover:border-accent text-white px-16 py-8 rounded-full text-base font-black uppercase tracking-widest transition-all">
              Partner With Us
            </button>
          </div>
        </motion.div>

        <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end gap-12 border-t border-white/5 pt-12">
          <div className="text-left">
            <span className="text-2xl font-black text-white block mb-4 uppercase tracking-tighter">THE DUBAI <span className="text-accent underline decoration-1 underline-offset-8">MALL</span></span>
            <p className="text-foreground/40 text-[10px] uppercase font-bold tracking-widest max-w-xs">
              Managed by Emaar Malls Management (P.J.S.C).
            </p>
          </div>
          
          <div className="flex gap-16 text-[10px] font-black uppercase tracking-[0.3em] text-foreground/40">
            <div className="flex flex-col gap-4">
              <span className="text-accent">Leasing</span>
              <a href="#" className="hover:text-white transition-colors">Retail Space</a>
              <a href="#" className="hover:text-white transition-colors">Dining Concepts</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-accent">Contact</span>
              <span>+971 4 362 7500</span>
              <span>leasing@emaar.ae</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
