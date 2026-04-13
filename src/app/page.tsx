"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Brands from "@/components/Brands";
import Luxury from "@/components/Luxury";
import Dining from "@/components/Dining";
import Attractions from "@/components/Attractions";
import Events from "@/components/Events";
import Footer from "@/components/Footer";
import SlideWrapper from "@/components/SlideWrapper";
import DeckNavigation from "@/components/DeckNavigation";
import Navbar from "@/components/Navbar";

interface Slide {
  id: string;
  name: string;
  component: React.ComponentType;
  label: string;
}

const slides: Slide[] = [
  { id: "overview", name: "Overview", component: Hero, label: "01 Overview" },
  { id: "stats", name: "Why This Property", component: Stats, label: "02 Performance" },
  { id: "retail", name: "Retail ecosystem", component: Brands, label: "03 Retail" },
  { id: "luxury", name: "Luxury Experience", component: Luxury, label: "04 Luxury" },
  { id: "dining", name: "Dining & Lifestyle", component: Dining, label: "05 Dining" },
  { id: "attractions", name: "Attractions", component: Attractions, label: "06 Attractions" },
  { id: "events", name: "Events & Platform", component: Events, label: "07 Events" },
  { id: "opportunities", name: "Opportunities", component: Footer, label: "08 Opportunities" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const lastScrollTime = useRef(0);

  const navigateTo = useCallback((index: number) => {
    if (index === currentSlide || isAnimating) return;
    
    setIsAnimating(true);
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
    
    // Unlock after transition duration (matches SlideWrapper duration)
    setTimeout(() => {
      setIsAnimating(false);
    }, 850); 
  }, [currentSlide, isAnimating]);

  const handleNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      navigateTo(currentSlide + 1);
    }
  }, [currentSlide, navigateTo]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      navigateTo(currentSlide - 1);
    }
  }, [currentSlide, navigateTo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimating) return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        navigateTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        navigateTo(slides.length - 1);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault(); // Lock standard scrolling COMPLETELY
      
      const now = Date.now();
      if (now - lastScrollTime.current < 1200 || isAnimating) return; 

      if (Math.abs(e.deltaY) > 30) {
        if (e.deltaY > 0) {
          handleNext();
        } else {
          handlePrev();
        }
        lastScrollTime.current = now;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [handleNext, handlePrev, navigateTo, isAnimating]);

  return (
    <main className="relative h-screen w-full overflow-hidden bg-background selection:bg-accent selection:text-background font-sans">
      <Navbar />
      
      <div className="relative h-full w-full bg-background">
        <AnimatePresence initial={false} mode="popLayout">
          {slides.map((slide, index) => (
            index === currentSlide && (
              <SlideWrapper 
                key={slide.id} 
                isActive={true} 
                direction={direction}
              >
                <slide.component />
              </SlideWrapper>
            )
          ))}
        </AnimatePresence>
      </div>

      <DeckNavigation 
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onNavigate={navigateTo}
        sections={slides.map(s => ({ name: s.id, label: s.label }))}
      />
      
      {/* Animated Scanlines for Premium Feel */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
    </main>
  );
}
