"use client";

import { motion } from "framer-motion";
import VideoBackground from "./VideoBackground";

export default function Dining() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <VideoBackground
        src="https://cdn.pixabay.com/video/2021/08/30/86958-595034336_large.mp4"
        poster="https://images.unsplash.com/photo-1550966842-30c29a657e05?auto=format&fit=crop&q=80"
        overlayOpacity={0.7}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-4 block">
            Culinary Excellence
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight uppercase">
            A Destination That <br />
            <span className="text-accent">Drives Repeat Visits</span>
          </h2>
          <p className="text-lg text-white/60 mb-12 font-medium max-w-xl">
            With over 200 food and beverage outlets, including world-renowned 
            Michelin-starred concepts and vibrant casual dining, we offer a 
            global culinary journey that keeps visitors returning day after day.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="bg-accent text-background px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all">
              Lease Dining Space
            </button>
            <button className="border border-white/20 hover:border-accent text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all">
              Explore Concepts
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-square lg:aspect-video rounded-2xl overflow-hidden border border-white/10"
        >
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80" 
            alt="Dining Experience" 
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-8 left-8">
            <span className="text-accent text-[10px] font-black uppercase tracking-[0.3em] block mb-1">Global Gastronomy</span>
            <h3 className="text-2xl font-black text-white uppercase">World-Class Dining</h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
