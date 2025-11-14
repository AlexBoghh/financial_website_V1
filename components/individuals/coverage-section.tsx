"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Banknote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CoverageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(statsRef.current?.children || [], {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    {
      icon: Globe,
      number: "120+",
      label: "Countries",
      sublabel: "Send money worldwide",
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      icon: Banknote,
      number: "180+",
      label: "Currencies",
      sublabel: "Multiple currency support",
      gradient: "from-[#88B04B] to-[#6FA832]",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Global Reach, Local Expertise
          </h2>
          <p className="text-xl text-slate-600">
            Send money to friends and family in over 120 countries across 6 continents
          </p>
        </div>

        {/* Stats Cards */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-12 border-2 border-slate-200 hover:border-transparent hover:shadow-2xl transition-all"
              >
                {/* Gradient border on hover */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity -z-10`}
                  style={{ padding: "3px" }}
                >
                  <div className="w-full h-full bg-white rounded-3xl" />
                </div>

                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${stat.gradient} mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-12 h-12 text-white" />
                  </div>

                  {/* Number */}
                  <div className={`text-6xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-3`}>
                    {stat.number}
                  </div>

                  {/* Label */}
                  <div className="text-2xl font-bold text-slate-900 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-slate-600">
                    {stat.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Country Flags */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Popular Destinations
              </h3>
              <p className="text-slate-600">
                Send money instantly to these countries and many more
              </p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8">
              {[
                { flag: "🇬🇧", name: "United Kingdom" },
                { flag: "🇺🇸", name: "United States" },
                { flag: "🇪🇺", name: "Europe" },
                { flag: "🇨🇦", name: "Canada" },
                { flag: "🇦🇺", name: "Australia" },
                { flag: "🇮🇳", name: "India" },
                { flag: "🇵🇰", name: "Pakistan" },
                { flag: "🇦🇪", name: "UAE" },
                { flag: "🇸🇬", name: "Singapore" },
                { flag: "🇯🇵", name: "Japan" },
              ].map((country, index) => (
                <div
                  key={index}
                  className="group flex flex-col items-center gap-2 cursor-pointer"
                >
                  <div className="text-5xl group-hover:scale-125 transition-transform">
                    {country.flag}
                  </div>
                  <span className="text-xs text-slate-600 group-hover:text-slate-900 font-medium transition-colors">
                    {country.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <button className="text-[#88B04B] font-semibold hover:underline">
                View all countries →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
