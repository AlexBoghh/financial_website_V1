"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight, TrendingDown, Clock, Shield, Play } from "lucide-react";
import { BubbleBackground } from "@/components/ui/shadcn-io/bubble-background";

export default function IndividualsHeroV3() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(contentRef.current?.children || [], {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      }).from(
        videoRef.current,
        {
          scale: 0.95,
          opacity: 0,
          duration: 1,
        },
        "-=0.5"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);


  const badges = [
    { icon: TrendingDown, text: "Best Rates Guaranteed" },
    { icon: Clock, text: "Fast & Secure" },
    { icon: Shield, text: "FCA Regulated" },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col pt-20 pb-24"
    >
      {/* Shape Container with Bubble Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Bottom section - Light background */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-slate-50 to-orange-50/30 z-0" />

        {/* Bubble Background - Masked with Rectangle Shape */}
        <div
          className="absolute inset-0 w-full h-full z-10"
          style={{
            clipPath: 'url(#hero-shape)',
          }}
        >
          <BubbleBackground
            className="absolute inset-0"
            interactive={false}
            colors={{
              first: "255,180,0",     // Golden yellow
              second: "255,140,50",   // Warm orange
              third: "251,157,12",    // #FB9D0C - Brand orange
              fourth: "255,200,80",   // Light golden
              fifth: "255,160,30",    // Amber
              sixth: "240,150,40",    // Deep golden
            }}
          />
          {/* Add subtle overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10 pointer-events-none" />
        </div>
      </div>

      {/* SVG Clip Path Definition */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="hero-shape" clipPathUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="0.65" />
          </clipPath>
        </defs>
      </svg>

      <div className="container mx-auto px-6 relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-6xl mx-auto">
          {/* Centered Content */}
          <div ref={contentRef} className="text-center space-y-10 mb-20">
            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[1] tracking-tight">
                <span className="block text-white drop-shadow-lg">
                  Anywhere Anytime
                </span>
                <span className="block text-slate-900 mt-3">
                  Money Movers
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-white/90 font-normal leading-relaxed max-w-4xl mx-auto">
                Secure transfers, real exchange rates, and global payment accounts—all in one place
              </p>
            </div>

            {/* Value Proposition Pills - Redesigned */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {badges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={index}
                    className="group relative overflow-hidden"
                  >
                    {/* Pill Container */}
                    <div className="relative flex items-center gap-2.5 px-5 py-2.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-all cursor-default">
                      <Icon className="w-4 h-4 text-white" strokeWidth={2.5} />
                      <span className="text-sm font-medium text-white tracking-wide">
                        {badge.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons - More Spacing */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <button className="group px-12 py-5 bg-white text-[#AE0059] font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center gap-3 shadow-xl">
                Get Started Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
              </button>
              <button className="px-12 py-5 border border-white/20 bg-white/5 backdrop-blur-2xl text-white font-semibold text-lg rounded-xl hover:bg-white/10 hover:border-white/30 transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Video Placeholder - Centered */}
          <div ref={videoRef} className="max-w-4xl mx-auto">
            <div className="group relative aspect-video bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-white hover:shadow-3xl transition-all">
              {/* Video Placeholder with Play Button */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-pulse" />
                  <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-white rounded-full animate-pulse delay-300" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-white rounded-full animate-pulse delay-700" />
                </div>

                {/* Play Button */}
                <button className="group/play relative z-10 flex items-center justify-center w-28 h-28 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-full shadow-2xl hover:scale-110 transition-all">
                  <Play className="w-12 h-12 text-white ml-2 group-hover/play:scale-110 transition-transform" fill="currentColor" />
                </button>

                {/* Video Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    See How USI Money Works
                  </h3>
                  <p className="text-white/90 text-lg">
                    Transfer money globally in 3 simple steps
                  </p>
                </div>
              </div>

              {/* Actual video (uncomment and add video URL when ready) */}
              {/*
              <video
                className="w-full h-full object-cover"
                controls
                poster="/path-to-poster-image.jpg"
              >
                <source src="/path-to-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              */}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
