"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import { GradientBackground } from "@/components/gradient-background";
import ImageMouseTrail from "@/components/ui/mousetrail";
import Link from "next/link";

// User images for mouse trail effect
const trailImages = [
  '/slides individual/1.png',
  '/slides individual/2.png',
  '/slides individual/3.png',
  '/slides individual/4.png',
  '/slides individual/5.png',
  '/slides individual/6.png',
  '/slides individual/7.png',
  '/slides individual/8.png',
];

export default function IndividualsHeroV3() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(contentRef.current?.children || [], {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col pt-20 pb-24"
    >
      {/* Shape Container with Shader Gradient Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Bottom section - Light background */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-slate-50 to-orange-50/30 z-0" />

        {/* Shader Gradient Background - Masked with Rectangle Shape */}
        <div
          className="absolute inset-0 w-full h-full z-10"
          style={{
            clipPath: 'url(#hero-shape)',
          }}
        >
          <GradientBackground
            colorBack="hsl(333, 68%, 42%)"
            colors={[
              "hsl(332, 68%, 48%)",
              "hsl(340, 75%, 55%)",
              "hsl(28, 95%, 52%)",
              "hsl(32, 98%, 58%)"
            ]}
            softness={0.8}
            intensity={0.5}
            noise={0.1}
            shape="corners"
            offsetX={0}
            offsetY={0}
            scale={1.2}
            rotation={15}
            speed={1.5}
          />
        </div>
      </div>

      {/* SVG Clip Path Definition */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="hero-shape" clipPathUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" />
          </clipPath>
        </defs>
      </svg>

      {/* Mouse Trail Effect - wraps entire hero content */}
      <ImageMouseTrail
        items={trailImages}
        maxNumberOfImages={5}
        distance={30}
        imgClass="w-28 h-36 sm:w-40 sm:h-48"
        className="relative z-20 flex-1 flex items-center w-full"
      >
        {/* Hero Content */}
        <div className="container mx-auto px-6 w-full pointer-events-none">
          <div className="w-full max-w-5xl mx-auto">
            {/* Centered Content */}
            <div ref={contentRef} className="text-center space-y-8 mb-16">
              {/* Main Headline */}
              <div className="space-y-5">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                  <span className="block text-white drop-shadow-lg">
                    Anywhere Anytime
                  </span>
                  <span className="block mt-2">
                    <span
                      className="font-[family-name:var(--font-playfair)] italic font-semibold bg-gradient-to-r from-[#FFB347] via-[#FFCC33] to-[#FFA500] bg-clip-text text-transparent"
                    >
                      Money
                    </span>
                    <span className="text-white drop-shadow-lg"> Movers</span>
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-white/90 font-normal leading-relaxed max-w-2xl mx-auto">
                  Secure transfers, real exchange rates, and global payment accounts—all in one place
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 pointer-events-auto px-4 md:px-0">
                <Link href="/individuals/download-app" className="group w-full md:w-auto px-8 md:px-10 py-4 bg-white text-[#AE0059] font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-xl whitespace-nowrap">
                  Get Started Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
                </Link>
                <Link href="/individuals/how-it-works" className="w-full md:w-auto px-8 md:px-10 py-4 border border-white/20 bg-white/5 backdrop-blur-2xl text-white font-semibold text-lg rounded-xl hover:bg-white/10 hover:border-white/30 transition-all whitespace-nowrap text-center">
                  Learn More
                </Link>
              </div>
            </div>

          </div>
        </div>
      </ImageMouseTrail>
    </section>
  );
}
