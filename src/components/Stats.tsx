"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import VideoBackground from "./VideoBackground";

const stats = [
  { label: "Annual Visitors", value: 100, suffix: "M+", icon: "👥" },
  { label: "Total Area", value: 1.1, suffix: "M sq.m", icon: "📐" },
  { label: "Luxury Stores", value: 1200, suffix: "+", icon: "💎" },
  { label: "Global Reach", value: 200, suffix: "+ Countries", icon: "🌍" },
];

function Counter({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalMiliseconds = duration * 1000;
      const incrementTime = 50;
      const totalSteps = totalMiliseconds / incrementTime;
      const incrementValue = end / totalSteps;

      const timer = setInterval(() => {
        start += incrementValue;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-6xl font-black text-white tabular-nums">
      {Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-background overflow-hidden">
      <VideoBackground
        src="https://cdn.pixabay.com/video/2016/11/15/6387-191695740_large.mp4"
        poster="https://images.unsplash.com/photo-1519167758481-12f86427d110?auto=format&fit=crop&q=80"
        overlayOpacity={0.8}
        blur={true}
      />
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-20">
          <span className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-4 block">Proven Performance</span>
          <h2 className="text-4xl md:text-7xl font-black text-white leading-tight uppercase">
            WHY THIS PROPERTY: <br />
            <span className="text-accent">UNMATCHED SCALE & REACH</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: false }}
              className="flex flex-col items-center text-center group"
            >
              <span className="text-5xl mb-6 group-hover:scale-125 transition-transform duration-500">{stat.icon}</span>
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="mt-4 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-accent/60">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="bg-white/10 border border-white/20 hover:border-accent text-white px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all">
            Download Performance Report
          </button>
        </div>
      </div>
    </section>
  );
}
