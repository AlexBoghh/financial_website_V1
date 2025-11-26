"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Globe, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function BusinessCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children || [], {
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 75%",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: Globe,
      text: "Send to 160+ countries in 50+ currencies",
    },
    {
      icon: Shield,
      text: "Bank-level security & regulatory compliance",
    },
    {
      icon: Building2,
      text: "Dedicated account manager for your business",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-[#1a4d2e] to-[#2d6b45]">
      <div className="container mx-auto px-6">
        <div ref={contentRef} className="max-w-4xl mx-auto text-center text-white space-y-8">
          {/* Icon */}
          <div className="inline-flex p-6 bg-white/10 backdrop-blur-sm rounded-3xl">
            <Building2 className="w-16 h-16 text-white" />
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold">
            Open Your Business Account
          </h2>

          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Join 50,000+ businesses that trust us for global payments.
            Get started in minutes with no setup fees and save up to 19x on international transfers.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto py-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                >
                  <Icon className="w-8 h-8 text-white" />
                  <p className="text-sm text-white/90 text-center">{feature.text}</p>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 md:px-0">
            <Link href="/business/contact-sales" className="group w-full md:w-auto flex items-center justify-center gap-3 px-8 md:px-10 py-4 bg-white text-[#1a4d2e] font-bold text-lg rounded-xl hover:bg-white/90 hover:shadow-2xl transition-all whitespace-nowrap">
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link href="/business/contact-sales" className="w-full md:w-auto flex items-center justify-center gap-3 px-8 md:px-10 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold text-lg rounded-xl hover:bg-white/20 hover:border-white/50 transition-all whitespace-nowrap">
              Talk to Sales
            </Link>
          </div>

          <p className="text-sm text-white/70">
            No setup fees • No monthly minimums • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
