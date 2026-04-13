"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  overlayOpacity?: number;
  className?: string;
  blur?: boolean;
}

export default function VideoBackground({
  src,
  poster,
  overlayOpacity = 0.6,
  className,
  blur = false,
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, {
    once: false,
    margin: "200px", // Start loading when within 200px of viewport
  });
  
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (isInView && !shouldLoad) {
      setShouldLoad(true);
    }
  }, [isInView, shouldLoad]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 w-full h-full overflow-hidden pointer-events-none", className)}
    >
      {/* Poster / Fallback */}
      {poster && (
        <div
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-opacity duration-1000 z-0",
            shouldLoad ? "opacity-0" : "opacity-100"
          )}
          style={{ backgroundImage: `url(${poster})` }}
        />
      )}

      {/* Video Element */}
      {shouldLoad && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className={cn(
            "absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-1000",
            blur && "scale-105 blur-sm"
          )}
          poster={poster}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      {/* Cinematic Overlays */}
      <div 
        className="absolute inset-0 z-10 bg-gradient-to-b from-background/20 via-transparent to-background/80" 
        style={{ backgroundColor: `rgba(11, 11, 11, ${overlayOpacity})` }}
      />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,_transparent_0%,_#0B0B0B_100%)] opacity-40" />
    </div>
  );
}
