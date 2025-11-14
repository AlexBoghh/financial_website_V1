"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wallet, CreditCard, Send, Calculator, Layers, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function BusinessFeatures() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(featuresRef.current?.children || [], {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 75%",
        },
        y: 80,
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
      icon: Wallet,
      title: "Business Wallets",
      description:
        "Multi-currency wallets to hold, manage, and convert funds instantly. Keep money where you need it, when you need it.",
      gradient: "from-purple-500 to-indigo-600",
      iconBg: "from-purple-500/10 to-indigo-600/10",
    },
    {
      icon: CreditCard,
      title: "Corporate Cards",
      description:
        "Issue virtual and physical cards to your team with granular controls, spending limits, and real-time expense tracking.",
      gradient: "from-blue-500 to-cyan-600",
      iconBg: "from-blue-500/10 to-cyan-600/10",
    },
    {
      icon: Send,
      title: "Global Remittance",
      description:
        "Send payments to 120+ countries with transparent fees, real exchange rates, and instant settlement options.",
      gradient: "from-[#FB3A7C] to-rose-600",
      iconBg: "from-[#FB3A7C]/10 to-rose-600/10",
    },
    {
      icon: Calculator,
      title: "Smart Calculator",
      description:
        "Calculate exact costs upfront with our transparent rate calculator. No surprises, no hidden fees, just honest pricing.",
      gradient: "from-emerald-500 to-teal-600",
      iconBg: "from-emerald-500/10 to-teal-600/10",
    },
    {
      icon: Layers,
      title: "Payment Accounts",
      description:
        "Get local bank accounts in GBP, EUR, and USD. Receive payments like a local business in multiple markets.",
      gradient: "from-orange-500 to-amber-600",
      iconBg: "from-orange-500/10 to-amber-600/10",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-level encryption, multi-factor authentication, and compliance with global financial regulations built-in.",
      gradient: "from-slate-700 to-slate-900",
      iconBg: "from-slate-700/10 to-slate-900/10",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />

      <div className="container mx-auto px-6">
        {/* Section heading */}
        <div ref={headingRef} className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Everything Your Business Needs
            </span>
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            A complete suite of financial tools designed to help your business
            operate globally with ease and confidence.
          </p>
        </div>

        {/* Features grid */}
        <div
          ref={featuresRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 border border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity -z-10`} style={{ padding: "2px" }}>
                  <div className="w-full h-full bg-white rounded-2xl" />
                </div>

                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.iconBg} mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 bg-gradient-to-br ${feature.gradient} bg-clip-text text-transparent`} style={{ stroke: "url(#gradient)" }} />
                  <svg width="0" height="0">
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" className="text-purple-500" />
                        <stop offset="100%" className="text-indigo-600" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-700 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 blur-2xl transition-opacity -z-10`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
