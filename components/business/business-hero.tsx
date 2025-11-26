"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight, CheckCircle2, Building2, Globe2, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function BusinessHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        rotationX: -15,
      })
        .from(
          subtitleRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          benefitsRef.current?.children || [],
          {
            x: -30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          "-=0.4"
        )
        .from(
          ctaRef.current?.children || [],
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
          },
          "-=0.3"
        )
        .from(
          statsRef.current?.children || [],
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
          },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const benefits = [
    "No hidden fees or surprise charges",
    "Real-time payment tracking and analytics",
    "24/7 dedicated business support",
  ];

  const stats = [
    { icon: Building2, value: "50,000+", label: "Businesses Trust Us" },
    { icon: Globe2, value: "120+", label: "Countries Covered" },
    { icon: TrendingUp, value: "$5B+", label: "Transferred Annually" },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/30 pt-24 pb-20"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-[#FB3A7C]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#FB3A7C]/5 to-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main heading */}
          <h1
            ref={titleRef}
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
            style={{ perspective: "1000px" }}
          >
            <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
              Global Payments{" "}
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#FB3A7C] via-[#FF5A8C] to-[#FB3A7C] bg-clip-text text-transparent">
              Built for Business
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Streamline your international payments with transparent pricing,
            instant transfers, and enterprise-grade security. Scale globally
            without the complexity.
          </p>

          {/* Benefits list */}
          <div ref={benefitsRef} className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm md:text-base font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/business/contact-sales" className="group relative px-8 py-4 bg-[#FB3A7C] text-white font-semibold rounded-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-[#FB3A7C]/30 hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                Contact Sales
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#FB3A7C] to-[#FF5A8C] opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>

            <Link href="/business/contact-sales" className="group px-8 py-4 bg-white text-slate-900 font-semibold rounded-xl border-2 border-slate-200 hover:border-[#FB3A7C] transition-all hover:shadow-lg">
              <span className="flex items-center gap-2">
                Request Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-[#FB3A7C]/10 to-blue-500/10 rounded-xl">
                      <Icon className="w-8 h-8 text-[#FB3A7C]" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
