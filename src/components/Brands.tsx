"use client";

import { motion } from "framer-motion";

const brands = [
  "GUCCI", "PRADA", "LOUIS VUITTON", "HERMÈS", "CHANEL", "DIOR", 
  "ROLEX", "CARTIER", "APPLE", "BLOOMINGDALE'S", "GALERIES LAFAYETTE",
  "SEPHORA", "ZARA", "H&M"
];

export default function Brands() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-secondary/50 overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-4 block"
        >
          Unrivaled Retail Ecosystem
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-7xl font-black tracking-tight mb-8 leading-tight uppercase"
        >
          HOME TO THE WORLD&apos;S MOST <br />
          <span className="text-accent">POWERFUL BRANDS</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-foreground/40 max-w-2xl mx-auto font-medium"
        >
          From high-street favorites to exclusive boutiques, we provide 
          the ultimate platform for commercial success and global brand visibility.
        </motion.p>
      </div>

      <div className="w-full flex overflow-hidden select-none gap-12 group mb-16">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex flex-none gap-12 items-center min-w-full"
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="text-3xl md:text-6xl font-black text-foreground/10 hover:text-accent transition-colors cursor-default whitespace-nowrap px-8"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center">
        <button className="bg-accent text-background px-12 py-5 rounded-full text-sm font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl shadow-accent/10">
          Lease Retail Space Now
        </button>
      </div>

      {/* Visual Glare */}
      <div className="absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-background to-transparent z-10" />
    </section>
  );
}
