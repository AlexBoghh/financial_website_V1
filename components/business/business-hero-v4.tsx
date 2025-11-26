"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import { GradientBackground } from "@/components/gradient-background";
import ImageMouseTrail from "@/components/ui/mousetrail";
import Link from "next/link";

// Business images for mouse trail effect
const trailImages = [
  '/Business/1.png',
  '/Business/2.png',
  '/Business/3.png',
  '/Business/4.png',
  '/Business/5.png',
  '/Business/6.png',
  '/Business/7.png',
  '/Business/8.png',
];

export default function BusinessHeroV4() {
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
        <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-slate-50 to-emerald-50/30 z-0" />

        {/* Shader Gradient Background - Business Green Theme */}
        <div
          className="absolute inset-0 w-full h-full z-10"
          style={{
            clipPath: 'url(#business-hero-shape)',
          }}
        >
          <GradientBackground
            colorBack="hsl(160, 45%, 25%)"
            colors={[
              "hsl(160, 50%, 30%)",
              "hsl(155, 55%, 35%)",
              "hsl(165, 60%, 28%)",
              "hsl(150, 50%, 32%)"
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
          <clipPath id="business-hero-shape" clipPathUnits="objectBoundingBox">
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
                    Global Business
                  </span>
                  <span className="block mt-2">
                    <span
                      className="font-[family-name:var(--font-playfair)] italic font-semibold bg-gradient-to-r from-[#7DD3A8] via-[#A8E6CF] to-[#6BCF8E] bg-clip-text text-transparent"
                    >
                      Payments
                    </span>
                    <span className="text-white drop-shadow-lg"> Made Simple</span>
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-white/90 font-normal leading-relaxed max-w-2xl mx-auto">
                  Save up to 19x on international fees. Manage 50+ currencies and send payments to 160 countries.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 pointer-events-auto px-4 md:px-0">
                <Link href="/business/contact-sales" className="group w-full md:w-auto px-8 md:px-10 py-4 bg-white text-[#1a4d2e] font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-xl whitespace-nowrap">
                  Open Business Account
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
                </Link>
                <Link href="/business/contact-sales" className="w-full md:w-auto px-8 md:px-10 py-4 border border-white/20 bg-white/5 backdrop-blur-2xl text-white font-semibold text-lg rounded-xl hover:bg-white/10 hover:border-white/30 transition-all whitespace-nowrap text-center">
                  Talk to Sales
                </Link>
              </div>
            </div>

          </div>
        </div>
      </ImageMouseTrail>
    </section>
  );
}
