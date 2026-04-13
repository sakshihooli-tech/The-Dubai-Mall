"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import VideoBackground from "./VideoBackground";

export default function Luxury() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="luxury" ref={containerRef} className="relative min-h-screen py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative z-10 px-0 md:px-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-4 block">
              Curated Exclusivity
            </span>
            <h2 className="text-4xl md:text-7xl font-black mb-8 leading-none">
              A PRECEDENT <br />
              <span className="text-accent">IN LUXURY</span>
            </h2>
            <p className="text-lg text-foreground/60 mb-12 font-medium leading-relaxed">
              Step into Fashion Avenue, an architectural masterpiece housing 
              the largest collection of high-fashion and luxury brands under one 
              roof. From personalized shopping to VIP valet services, 
              we redefine what it means to experience exclusivity.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="text-2xl font-bold text-white block mb-2">VIP Lounge</span>
                <span className="text-sm text-foreground/40 font-medium">Ultra-exclusive access for elite members.</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-white block mb-2">Valet Elite</span>
                <span className="text-sm text-foreground/40 font-medium">Seamless arrival at the dedicated luxury entrance.</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative h-[600px] md:h-[800px] rounded-2xl overflow-hidden group shadow-2xl shadow-accent/5">
          <motion.div style={{ y }} className="absolute inset-0 w-full h-[140%]">
            <VideoBackground
              src="https://cdn.pixabay.com/video/2015/10/16/1006-138406161_large.mp4"
              poster="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80"
              overlayOpacity={0.4}
            />
          </motion.div>
          
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
          
          <div className="absolute bottom-12 left-12 right-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-black/40 backdrop-blur-md border border-white/10 rounded-xl"
            >
              <span className="text-accent text-xs font-black uppercase tracking-widest block mb-1">Unmatched Scale</span>
              <span className="text-xl font-bold text-white uppercase">440,000 SQ FT of Pure Fashion</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
