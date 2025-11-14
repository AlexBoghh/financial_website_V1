"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(videoRef.current, {
        scrollTrigger: {
          trigger: videoRef.current,
          start: "top 80%",
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              See How It Works
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Watch how easy it is to send money internationally with USI Money
            </p>
          </div>

          {/* Video Container */}
          <div
            ref={videoRef}
            className="group relative aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl overflow-hidden shadow-2xl border-4 border-white hover:shadow-3xl transition-all"
          >
            {/* Placeholder with play button */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0F4C81]/90 to-[#1565A8]/90">
              {/* Decorative background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full" />
                <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-white rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-white rounded-full" />
              </div>

              {/* Play Button */}
              <button className="group/play relative z-10 flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-2xl hover:scale-110 transition-all">
                <Play className="w-10 h-10 text-[#0F4C81] ml-1 group-hover/play:scale-110 transition-transform" fill="currentColor" />
              </button>

              {/* Video Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Transfer Money in 3 Simple Steps
                </h3>
                <p className="text-white/90">
                  Sign up • Add funds • Send globally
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

          {/* Video Stats Below */}
          <div className="grid grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
            {[
              { number: "2min", label: "Average Setup Time" },
              { number: "Instant", label: "Transfer Speed" },
              { number: "24/7", label: "Support Available" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-200"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-[#0F4C81] to-[#1565A8] bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm font-medium text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
