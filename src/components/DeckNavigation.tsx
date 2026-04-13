"use client";

import { motion } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";

interface DeckNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNavigate: (index: number) => void;
  sections: { name: string; label: string }[];
}

export default function DeckNavigation({ 
  currentSlide, 
  totalSlides, 
  onNavigate, 
  sections 
}: DeckNavigationProps) {
  return (
    <>
      {/* Side Navigation Dots */}
      <div className="fixed right-12 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-6">
        {sections.map((section, index) => (
          <button
            key={section.name}
            onClick={() => onNavigate(index)}
            className="group relative flex items-center justify-end"
          >
            {/* Hover Label */}
            <span className={`
              mr-6 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 whitespace-nowrap
              ${currentSlide === index ? 'text-accent opacity-100 translate-x-0' : 'text-white/40 opacity-0 group-hover:opacity-100 translate-x-2'}
            `}>
              {section.label}
            </span>

            {/* Dot Indicator */}
            <div className="relative flex items-center justify-center">
              <motion.div
                initial={false}
                animate={{
                  scale: currentSlide === index ? 1.2 : 1,
                  borderColor: currentSlide === index ? "rgba(212,175,55,1)" : "rgba(255,255,255,0.2)"
                }}
                className={`
                  w-4 h-4 rounded-full border-2 transition-colors duration-500
                  ${currentSlide === index ? 'bg-accent' : 'bg-transparent group-hover:bg-white/20'}
                `}
              />
              
              {/* Pulse Ring for Active State */}
              {currentSlide === index && (
                <motion.div
                  layoutId="active-ring"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1.8 }}
                  className="absolute inset-0 rounded-full border border-accent/40"
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "linear"
                  }}
                />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Slide Progress Counter (Bottom Left) */}
      <div className="fixed bottom-12 left-12 z-50 flex items-center gap-8">
        <div className="flex flex-col items-start translate-y-1">
          <div className="flex items-baseline gap-1">
            <span className="text-accent text-5xl font-black tabular-nums tracking-tighter">
              {(currentSlide + 1).toString().padStart(2, '0')}
            </span>
            <span className="text-white/20 text-sm font-bold">/ {totalSlides.toString().padStart(2, '0')}</span>
          </div>
          <div className="w-24 h-[1px] bg-white/10 relative mt-2 overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-accent"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
              transition={{ duration: 0.8, ease: "circOut" }}
            />
          </div>
        </div>
      </div>

      {/* Global Slide Controls (Bottom Right) */}
      <div className="fixed bottom-12 right-12 z-50 flex items-center gap-4">
        <div className="flex flex-col items-end mr-4">
          <span className="text-[10px] uppercase font-black tracking-widest text-white/20 mb-1">Navigation</span>
          <div className="flex gap-2">
            <span className="w-6 h-6 flex items-center justify-center rounded border border-white/10 text-[10px] text-white/20 uppercase font-black">↑</span>
            <span className="w-6 h-6 flex items-center justify-center rounded border border-white/10 text-[10px] text-white/20 uppercase font-black">↓</span>
          </div>
        </div>

        <button
          onClick={() => onNavigate(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white/40 hover:text-white hover:border-accent hover:bg-white/5 transition-all disabled:opacity-0"
        >
          <ChevronUp size={24} />
        </button>
        <button
          onClick={() => onNavigate(Math.min(totalSlides - 1, currentSlide + 1))}
          disabled={currentSlide === totalSlides - 1}
          className="w-14 h-14 rounded-full bg-accent text-background flex items-center justify-center hover:bg-white transition-all disabled:opacity-0 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
        >
          <ChevronDown size={24} />
        </button>
      </div>
    </>
  );
}
