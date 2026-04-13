"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SlideWrapperProps {
  children: ReactNode;
  isActive: boolean;
  direction: number;
}

export default function SlideWrapper({ children, isActive, direction }: SlideWrapperProps) {
  // Variations for a more "Presentation Deck" feel
  // Slides slide UP from bottom (Next) or DOWN from top (Prev) over the existing slide
  return (
    <motion.div
      initial={{ 
        y: direction > 0 ? "100%" : direction < 0 ? "-100%" : 0,
        zIndex: isActive ? 10 : 0,
        opacity: isActive ? 1 : 0
      }}
      animate={{ 
        y: isActive ? 0 : direction > 0 ? "-20%" : "20%",
        zIndex: isActive ? 10 : 0,
        opacity: isActive ? 1 : 0,
        scale: isActive ? 1 : 0.95
      }}
      exit={{ 
        y: direction > 0 ? "-100%" : direction < 0 ? "100%" : 0,
        opacity: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
      }}
      transition={{ 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] 
      }}
      className="absolute inset-0 w-full h-full overflow-hidden"
      style={{ pointerEvents: isActive ? "auto" : "none" }}
    >
      {children}
    </motion.div>
  );
}
