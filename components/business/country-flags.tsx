"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function CountryFlags() {
  const sectionRef = useRef<HTMLElement>(null);
  const flagsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(flagsRef.current, {
        scrollTrigger: {
          trigger: flagsRef.current,
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const countries = [
    { flag: "🇪🇺", name: "Europe" },
    { flag: "🇬🇧", name: "United Kingdom" },
    { flag: "🇺🇸", name: "United States" },
    { flag: "🇯🇵", name: "Japan" },
    { flag: "🇦🇺", name: "Australia" },
    { flag: "🇨🇦", name: "Canada" },
    { flag: "🇹🇿", name: "Tanzania" },
    { flag: "🇳🇬", name: "Nigeria" },
    { flag: "🇨🇭", name: "Switzerland" },
    { flag: "🇭🇰", name: "Hong Kong" },
    { flag: "🇸🇬", name: "Singapore" },
    { flag: "🇦🇪", name: "UAE" },
    { flag: "🇮🇳", name: "India" },
    { flag: "🇧🇷", name: "Brazil" },
    { flag: "🇲🇽", name: "Mexico" },
    { flag: "🇿🇦", name: "South Africa" },
  ];

  return (
    <section ref={sectionRef} className="py-16 bg-[#1a4d2e]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pay only for what you use
          </h3>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Transfer money to 160+ countries in 50+ currencies
          </p>
        </div>

        <div
          ref={flagsRef}
          className="flex flex-wrap justify-center items-center gap-8 max-w-5xl mx-auto"
        >
          {countries.map((country, index) => (
            <div
              key={index}
              className="group flex flex-col items-center gap-2 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <div className="text-5xl md:text-6xl transform group-hover:scale-110 transition-transform">
                {country.flag}
              </div>
              <span className="text-sm text-white/70 group-hover:text-white transition-colors">
                {country.name}
              </span>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/coverage/countries" className="px-8 py-4 bg-white text-[#1a4d2e] font-bold rounded-lg hover:bg-slate-100 transition-all inline-block">
            See all countries
          </Link>
        </div>
      </div>
    </section>
  );
}
