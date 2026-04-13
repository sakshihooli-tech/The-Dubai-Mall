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
    <section className="py-24 md:py-40 bg-background relative overflow-hidden">
      <VideoBackground
        src="https://cdn.pixabay.com/video/2016/11/15/6387-191695740_large.mp4"
        poster="https://images.unsplash.com/photo-1519167758481-12f86427d110?auto=format&fit=crop&q=80"
        overlayOpacity={0.8}
        blur={true}
      />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <span className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-500">{stat.icon}</span>
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="mt-2 text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-accent/60">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </section>
  );
}
