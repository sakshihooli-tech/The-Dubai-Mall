"use client";

import { motion } from "framer-motion";
import { Globe, Users, Share2, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary pt-32 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-9xl font-black mb-12 tracking-tighter leading-none">
            BE PART OF THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-accent to-white">
              FUTURE
            </span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-accent text-background px-12 py-6 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all shadow-2xl shadow-accent/20">
              Lease Now
            </button>
            <button className="border border-white/20 hover:border-accent text-white px-12 py-6 rounded-full text-sm font-bold uppercase tracking-widest transition-all">
              Schedule a Tour
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left border-t border-white/5 pt-12">
          <div className="md:col-span-2">
            <span className="text-2xl font-black text-white block mb-4">THE DUBAI <span className="text-accent underline decoration-1 underline-offset-8">MALL</span></span>
            <p className="text-foreground/40 text-sm max-w-sm mb-8 font-medium">
              The world&apos;s most visited retail and lifestyle destination. 
              Managed by Emaar Malls Management (P.J.S.C).
            </p>
            <div className="flex gap-4">
              {[Globe, Users, Share2].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-accent hover:border-accent transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-accent mb-6">Explore</h4>
            <ul className="space-y-4 text-sm font-bold text-foreground/40">
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">About Mall</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Leasing Opportunities</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Media Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-accent mb-6">Legal</h4>
            <ul className="space-y-4 text-sm font-bold text-foreground/40">
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-foreground/20">
          <span>© 2026 THE DUBAI MALL. ALL RIGHTS RESERVED.</span>
          <span className="flex items-center gap-2">Designed for Excellence <ExternalLink size={10} /></span>
        </div>
      </div>
    </footer>
  );
}
