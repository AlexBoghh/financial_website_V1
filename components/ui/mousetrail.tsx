'use client';

import React, { useRef, useCallback, useEffect, useState } from 'react';
import Image from 'next/image';

interface ImageMouseTrailProps {
  items: string[];
  children: React.ReactNode;
  maxNumberOfImages?: number;
  distance?: number;
  imgClass?: string;
  className?: string;
}

interface TrailImage {
  id: number;
  src: string;
  x: number;
  y: number;
  opacity: number;
}

export default function ImageMouseTrail({
  items,
  children,
  maxNumberOfImages = 5,
  distance = 25,
  imgClass = 'w-40 h-48',
  className = '',
}: ImageMouseTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [trailImages, setTrailImages] = useState<TrailImage[]>([]);
  const lastPosition = useRef({ x: 0, y: 0 });
  const imageIndex = useRef(0);
  const imageIdCounter = useRef(0);

  const addImage = useCallback((x: number, y: number) => {
    const newImage: TrailImage = {
      id: imageIdCounter.current++,
      src: items[imageIndex.current % items.length],
      x,
      y,
      opacity: 1,
    };

    imageIndex.current++;

    setTrailImages((prev) => {
      const updated = [...prev, newImage];
      // Keep only the last maxNumberOfImages
      if (updated.length > maxNumberOfImages) {
        return updated.slice(-maxNumberOfImages);
      }
      return updated;
    });

    // Fade out and remove the image after animation
    setTimeout(() => {
      setTrailImages((prev) =>
        prev.map((img) =>
          img.id === newImage.id ? { ...img, opacity: 0 } : img
        )
      );
    }, 100);

    setTimeout(() => {
      setTrailImages((prev) => prev.filter((img) => img.id !== newImage.id));
    }, 800);
  }, [items, maxNumberOfImages]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate distance from last position
    const dx = x - lastPosition.current.x;
    const dy = y - lastPosition.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist >= distance) {
      lastPosition.current = { x, y };
      addImage(x, y);
    }
  }, [distance, addImage]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Trail images */}
      {trailImages.map((img) => (
        <div
          key={img.id}
          className={`absolute pointer-events-none ${imgClass}`}
          style={{
            left: img.x,
            top: img.y,
            transform: 'translate(-50%, -50%)',
            opacity: img.opacity,
            transition: 'opacity 0.7s ease-out, transform 0.3s ease-out',
            zIndex: 40,
          }}
        >
          <Image
            src={img.src}
            alt="Trail image"
            fill
            className="object-cover rounded-xl shadow-2xl"
            sizes="(max-width: 640px) 112px, 160px"
          />
        </div>
      ))}

      {/* Children content */}
      {children}
    </div>
  );
}
