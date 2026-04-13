"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import VideoBackground from "./VideoBackground";

/**
 * Verified High-Availability Visuals
 * Using 'unoptimized' to bypass local proxy issues.
 */
const mallAttractions = [
  {
    title: "Dubai Aquarium",
    category: "Wonders",
    description: "One of the largest suspended aquariums in the world, housing thousands of aquatic animals.",
    image: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80",
    video: "https://cdn.pixabay.com/video/2019/03/21/22205-326032532_large.mp4",
  },
  {
    title: "Dubai Ice Rink",
    category: "Lifestyle",
    description: "An Olympic-size ice rink offering skating sessions and international tournaments.",
    image: "https://images.unsplash.com/photo-1682953393270-1dd49c0c4989?auto=format&fit=crop&q=80",
    video: "https://cdn.pixabay.com/video/2016/09/21/5363-183602506_large.mp4",
  },
  {
    title: "VR Park",
    category: "Entertainment",
    description: "The world's largest virtual reality and augmented reality attraction with dozens of thrill-rides.",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80",
    video: "https://cdn.pixabay.com/video/2020/06/03/40960-427958936_large.mp4",
  },
  {
    title: "Dubai Fountain",
    category: "Spectacle",
    description: "The world's largest choreographed fountain system, performing to a range of melodies.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80",
    video: "https://cdn.pixabay.com/video/2020/07/04/43632-436442654_large.mp4",
  },
];

export default function Attractions() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-secondary/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-4 block"
            >
              Unrivaled Entertainment
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-black tracking-tight leading-tight uppercase"
            >
              BEYOND SHOPPING: <br />
              <span className="text-accent">A MAGNETIC ECOSYSTEM</span>
            </motion.h2>
          </div>
          <div className="flex flex-col items-end gap-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-foreground/40 max-w-sm mb-0 font-medium uppercase tracking-[0.1em] text-xs leading-relaxed text-right font-bold"
            >
              We create memories that last forever 
              for over 100 million visitors every year, driving multi-hour dwell times.
            </motion.p>
            <button className="bg-accent text-background px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all">
              Sponsorship Opportunities
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-[500px]">
          {mallAttractions.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative rounded-2xl overflow-hidden cursor-pointer group flex transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{
                flex: hoveredIndex === i ? 2 : hoveredIndex === null ? 1 : 0.8
              }}
            >
              {/* Media Container */}
              <div className="absolute inset-0 w-full h-full bg-[#0B0B0B]">
                {/* 1. Underlying Video (Pre-loads on Hover) */}
                {hoveredIndex === i && (
                  <motion.div 
                    className="absolute inset-0 z-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                     <VideoBackground src={item.video} poster={item.image} overlayOpacity={0.1} />
                  </motion.div>
                )}

                {/* 2. Primary Image (Always Present, Fades on Hover) */}
                <div 
                  className="absolute inset-0 z-10 transition-opacity duration-500"
                  style={{ opacity: hoveredIndex === i ? 0.2 : 1 }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Cinematic Overlays (Top) */}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/95 via-black/20 to-transparent pointer-events-none" />
              
              {/* Content Layer */}
              <div className="absolute inset-0 z-30 p-8 flex flex-col justify-end pointer-events-none">
                <span className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-2">{item.category}</span>
                <h3 className="text-2xl font-black text-white uppercase mb-2 tracking-tight">{item.title}</h3>
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ 
                    opacity: hoveredIndex === i ? 1 : 0,
                    height: hoveredIndex === i ? "auto" : 0
                  }}
                  transition={{ duration: 0.5 }}
                  className="text-sm text-white/60 font-medium overflow-hidden"
                >
                  {item.description}
                </motion.p>
              </div>

              {/* Interaction Ring */}
              <div className="absolute inset-0 z-40 ring-1 ring-inset ring-white/10 group-hover:ring-accent/50 transition-colors rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
