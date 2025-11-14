"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, MapPin, Users, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function NetworkCoverage() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"business" | "personal">("business");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(mapRef.current, {
        scrollTrigger: {
          trigger: mapRef.current,
          start: "top 70%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(statsRef.current?.children || [], {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const regions = [
    { name: "North America", countries: 23, color: "from-blue-500 to-cyan-500" },
    { name: "Europe", countries: 45, color: "from-purple-500 to-indigo-500" },
    { name: "Asia Pacific", countries: 38, color: "from-[#FB3A7C] to-rose-500" },
    { name: "Latin America", countries: 28, color: "from-emerald-500 to-teal-500" },
    { name: "Middle East", countries: 18, color: "from-orange-500 to-amber-500" },
    { name: "Africa", countries: 21, color: "from-violet-500 to-purple-500" },
  ];

  const stats = [
    { icon: Globe, value: "173", label: "Countries", sublabel: "Global Reach" },
    { icon: MapPin, value: "180+", label: "Currencies", sublabel: "Supported" },
    { icon: Users, value: "50K+", label: "Businesses", sublabel: "Using Platform" },
    { icon: Zap, value: "99.9%", label: "Uptime", sublabel: "Guaranteed" },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FB3A7C]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Global Network,
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#FB3A7C] to-rose-400 bg-clip-text text-transparent">
              Local Expertise
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Send money to 173 countries and territories with competitive rates
            and fast delivery
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-slate-800/50 backdrop-blur-sm rounded-xl p-1 border border-slate-700">
            <button
              onClick={() => setActiveTab("business")}
              className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "business"
                  ? "bg-gradient-to-r from-[#FB3A7C] to-rose-600 text-white shadow-lg shadow-[#FB3A7C]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Business
            </button>
            <button
              onClick={() => setActiveTab("personal")}
              className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "personal"
                  ? "bg-gradient-to-r from-[#FB3A7C] to-rose-600 text-white shadow-lg shadow-[#FB3A7C]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Personal
            </button>
          </div>
        </div>

        {/* World Map Visualization */}
        <div
          ref={mapRef}
          className="max-w-5xl mx-auto mb-16 bg-slate-800/30 backdrop-blur-sm rounded-3xl p-12 border border-slate-700/50"
        >
          {/* Regions Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {regions.map((region, index) => (
              <div
                key={index}
                className="group relative bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-transparent hover:shadow-2xl hover:shadow-[#FB3A7C]/20 transition-all cursor-pointer"
              >
                {/* Gradient border on hover */}
                <div
                  className={`absolute inset-0 rounded-xl bg-gradient-to-br ${region.color} opacity-0 group-hover:opacity-100 transition-opacity -z-10`}
                  style={{ padding: "2px" }}
                >
                  <div className="w-full h-full bg-slate-800 rounded-xl" />
                </div>

                <div className="flex items-start justify-between mb-3">
                  <MapPin className={`w-6 h-6 bg-gradient-to-br ${region.color} bg-clip-text text-transparent`} />
                  <div className="text-3xl font-bold text-white">{region.countries}</div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {region.name}
                </h3>
                <p className="text-sm text-slate-400">Countries Available</p>
              </div>
            ))}
          </div>

          {/* Decorative world map dots */}
          <div className="mt-12 relative h-64 bg-slate-900/50 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold bg-gradient-to-r from-[#FB3A7C] to-blue-500 bg-clip-text text-transparent mb-2">
                  173
                </div>
                <div className="text-xl text-slate-400">
                  Countries & Territories
                </div>
              </div>
            </div>
            {/* Animated dots */}
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-[#FB3A7C] rounded-full animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  opacity: 0.3 + Math.random() * 0.7,
                }}
              />
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-[#FB3A7C]/50 transition-all group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 bg-gradient-to-br from-[#FB3A7C]/10 to-blue-500/10 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-[#FB3A7C]" />
                  </div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-white mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-slate-400">{stat.sublabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
