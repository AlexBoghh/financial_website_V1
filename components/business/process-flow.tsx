"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UserPlus, FileCheck, CreditCard, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessFlow() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (pathRef.current) {
        gsap.from(pathRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
          strokeDashoffset: 1000,
          duration: 2,
          ease: "power2.inOut",
        });
      }

      gsap.from(stepsRef.current?.children || [], {
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 70%",
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      icon: UserPlus,
      step: "01",
      title: "Sign Up",
      description:
        "Create your business account in minutes with just your company details. No lengthy paperwork.",
      color: "from-blue-500 to-cyan-600",
      bgColor: "from-blue-500/10 to-cyan-600/10",
    },
    {
      icon: FileCheck,
      step: "02",
      title: "Verify",
      description:
        "Complete a simple verification process. We'll review your documents and approve within 24 hours.",
      color: "from-purple-500 to-indigo-600",
      bgColor: "from-purple-500/10 to-indigo-600/10",
    },
    {
      icon: CreditCard,
      step: "03",
      title: "Fund Account",
      description:
        "Add funds via bank transfer or card. Your money is secured with enterprise-grade encryption.",
      color: "from-[#FB3A7C] to-rose-600",
      bgColor: "from-[#FB3A7C]/10 to-rose-600/10",
    },
    {
      icon: CheckCircle,
      step: "04",
      title: "Send Globally",
      description:
        "Start sending payments to 120+ countries instantly with real-time tracking and notifications.",
      color: "from-emerald-500 to-teal-600",
      bgColor: "from-emerald-500/10 to-teal-600/10",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] -z-10" />

      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Get Started in{" "}
            </span>
            <span className="bg-gradient-to-r from-[#FB3A7C] to-rose-600 bg-clip-text text-transparent">
              4 Simple Steps
            </span>
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            From signup to your first global payment in under an hour
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connection Line (Desktop) */}
          <svg
            className="hidden lg:block absolute top-1/2 left-0 w-full h-2 -translate-y-1/2 -z-10"
            viewBox="0 0 1200 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={pathRef}
              d="M0 5 L1200 5"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeDasharray="1000"
              strokeDashoffset="0"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="33%" stopColor="#8b5cf6" />
                <stop offset="66%" stopColor="#FB3A7C" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
          </svg>

          {/* Steps Grid */}
          <div
            ref={stepsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-8 border-2 border-slate-100 hover:border-transparent hover:shadow-2xl transition-all duration-300"
                >
                  {/* Gradient border on hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-100 transition-opacity -z-10`}
                    style={{ padding: "2px" }}
                  >
                    <div className="w-full h-full bg-white rounded-2xl" />
                  </div>

                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -right-4 w-14 h-14 bg-gradient-to-br from-white to-slate-50 rounded-full flex items-center justify-center font-bold text-2xl text-slate-400 border-4 border-white shadow-lg group-hover:scale-110 transition-transform">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div
                    className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${step.bgColor} mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-10 h-10 text-slate-700" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Decorative element */}
                  <div
                    className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 blur-2xl transition-opacity -z-10`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="group relative px-10 py-5 bg-gradient-to-r from-[#FB3A7C] to-rose-600 text-white font-bold text-lg rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-[#FB3A7C]/30 hover:scale-105 transition-all">
            <span className="relative z-10">Start Your Free Account</span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-[#FB3A7C] opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <p className="text-sm text-slate-500 mt-4">
            No credit card required • Set up in 5 minutes
          </p>
        </div>
      </div>
    </section>
  );
}
