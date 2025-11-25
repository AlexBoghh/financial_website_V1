"use client"

import { GrainGradient } from "@paper-design/shaders-react"
import { useEffect, useRef, useState } from "react"

interface GradientBackgroundProps {
  colorBack?: string;
  colors?: string[];
  softness?: number;
  intensity?: number;
  noise?: number;
  shape?: "sphere" | "dots" | "corners" | "wave" | "truchet" | "ripple" | "blob";
  offsetX?: number;
  offsetY?: number;
  scale?: number;
  rotation?: number;
  speed?: number;
}

export function GradientBackground({
  colorBack = "hsl(333, 68%, 42%)",
  colors = ["hsl(36, 80%, 56%)", "hsl(36, 85%, 60%)", "hsl(36, 75%, 52%)"],
  softness = 0.76,
  intensity = 0.45,
  noise = 0,
  shape = "corners",
  offsetX = 0,
  offsetY = 0,
  scale = 1,
  rotation = 0,
  speed = 1,
}: GradientBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Pause shader animation when not visible for better performance
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ contain: 'strict' }} // Isolate shader from rest of page
    >
      <GrainGradient
        style={{ height: "100%", width: "100%" }}
        colorBack={colorBack}
        softness={softness}
        intensity={intensity}
        noise={noise}
        shape={shape}
        offsetX={offsetX}
        offsetY={offsetY}
        scale={scale}
        rotation={rotation}
        speed={isVisible ? speed * 0.5 : 0} // Reduce speed & pause when off-screen
        colors={colors}
      />
    </div>
  )
}
