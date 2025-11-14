"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Download, MessageSquare, Calendar } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function BusinessCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ctaRef.current, {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 75%",
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const ctaOptions = [
    {
      icon: MessageSquare,
      title: "Contact Sales",
      description: "Speak with our team about custom solutions for your business",
      buttonText: "Talk to Sales",
      buttonStyle: "bg-gradient-to-r from-[#FB3A7C] to-rose-600 text-white hover:shadow-2xl hover:shadow-[#FB3A7C]/30",
      iconColor: "text-[#FB3A7C]",
      iconBg: "from-[#FB3A7C]/10 to-rose-600/10",
    },
    {
      icon: Calendar,
      title: "Request Demo",
      description: "See our platform in action with a personalized walkthrough",
      buttonText: "Schedule Demo",
      buttonStyle: "bg-white text-slate-900 border-2 border-slate-200 hover:border-[#FB3A7C] hover:shadow-xl",
      iconColor: "text-blue-600",
      iconBg: "from-blue-500/10 to-cyan-600/10",
    },
    {
      icon: Download,
      title: "Download App",
      description: "Manage your business payments on the go with our mobile app",
      buttonText: "Get the App",
      buttonStyle: "bg-slate-900 text-white hover:bg-slate-800 hover:shadow-xl",
      iconColor: "text-slate-900",
      iconBg: "from-slate-900/10 to-slate-700/10",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#FB3A7C]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Main CTA Card */}
        <div
          ref={ctaRef}
          className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="relative p-12 md:p-16">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FB3A7C]/20 to-blue-500/20 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-[#FB3A7C]/20 rounded-full blur-3xl -z-10" />

            {/* Content */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  Ready to Transform
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#FB3A7C] via-rose-400 to-[#FB3A7C] bg-clip-text text-transparent">
                  Your Global Payments?
                </span>
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Join 50,000+ businesses that trust us for their international
                payment needs. Get started in minutes with no setup fees.
              </p>
            </div>

            {/* CTA Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {ctaOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <div
                    key={index}
                    className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-[#FB3A7C]/50 transition-all"
                  >
                    <div className={`inline-flex p-3 bg-gradient-to-br ${option.iconBg} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${option.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {option.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                      {option.description}
                    </p>
                    <button
                      className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${option.buttonStyle}`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        {option.buttonText}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-slate-700">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">50K+</div>
                <div className="text-sm text-slate-400">Active Businesses</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-slate-700" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">$5B+</div>
                <div className="text-sm text-slate-400">Transferred</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-slate-700" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">4.9/5</div>
                <div className="text-sm text-slate-400">Customer Rating</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-slate-700" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">24/7</div>
                <div className="text-sm text-slate-400">Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Info */}
        <div className="text-center mt-12">
          <p className="text-slate-600 mb-4">
            Trusted by industry-leading companies worldwide
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <span>🔒 Bank-level security</span>
            <span>•</span>
            <span>✓ FCA Regulated</span>
            <span>•</span>
            <span>⚡ Instant setup</span>
          </div>
        </div>
      </div>
    </section>
  );
}
