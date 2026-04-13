"use client";

import { motion } from "framer-motion";

const brands = [
  "GUCCI", "PRADA", "LOUIS VUITTON", "HERMÈS", "CHANEL", "DIOR", 
  "ROLEX", "CARTIER", "APPLE", "BLOOMINGDALE'S", "GALERIES LAFAYETTE",
  "SEPHORA", "ZARA", "H&M"
];

export default function Brands() {
  return (
    <section id="retail" className="py-24 bg-secondary/50 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black tracking-tight mb-4"
        >
          HOME TO THE WORLD&apos;S MOST <br />
          <span className="text-accent">POWERFUL BRANDS</span>
        </motion.h2>
      </div>

      <div className="flex overflow-hidden select-none gap-12 group">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex flex-none gap-12 items-center min-w-full"
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="text-2xl md:text-4xl font-black text-foreground/20 hover:text-accent transition-colors cursor-default whitespace-nowrap px-8"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Visual Glare */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10" />
    </section>
  );
}
