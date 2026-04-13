"use client";

import { motion } from "framer-motion";
import VideoBackground from "./VideoBackground";

export default function Luxury() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-4 block">
              Curated Exclusivity
            </span>
            <h2 className="text-4xl md:text-7xl font-black mb-8 leading-tight uppercase">
              THE PINNACLE OF <br />
              <span className="text-accent">GLOBAL LUXURY</span>
            </h2>
            <p className="text-lg text-foreground/60 mb-12 font-medium leading-relaxed">
              Fashion Avenue is an architectural masterpiece housing 
              the largest collection of high-fashion and luxury brands globally. 
              Position your brand alongside the elite names in haute couture.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <span className="text-2xl font-black text-white block mb-2">95%</span>
                <span className="text-xs text-foreground/40 font-bold uppercase tracking-widest leading-loose">Occupancy by World Tier-1 Luxury Brands</span>
              </div>
              <div>
                <span className="text-2xl font-black text-white block mb-2">Elite</span>
                <span className="text-xs text-foreground/40 font-bold uppercase tracking-widest leading-loose">Dedicated VIP Valet & Personal Shopping</span>
              </div>
            </div>

            <button className="bg-white text-black px-10 py-5 rounded-full text-sm font-black uppercase tracking-widest hover:bg-accent transition-all shadow-xl shadow-white/5">
              Position Your Brand
            </button>
          </motion.div>
        </div>

        <div className="relative h-[600px] rounded-2xl overflow-hidden group shadow-2xl shadow-accent/5 border border-white/5">
          <div className="absolute inset-0 w-full h-full">
            <VideoBackground
              src="https://cdn.pixabay.com/video/2015/10/16/1006-138406161_large.mp4"
              poster="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80"
              overlayOpacity={0.4}
            />
          </div>
          
          <div className="absolute bottom-8 left-8 right-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-black/40 backdrop-blur-md border border-white/10 rounded-xl"
            >
              <span className="text-accent text-xs font-black uppercase tracking-widest block mb-1">Fashion Avenue</span>
              <span className="text-xl font-bold text-white uppercase tracking-tight">440,000 SQ FT of Pure Opulence</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
