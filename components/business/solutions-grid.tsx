"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function SolutionsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current?.children || [], {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const solutions = [
    {
      category: "FOR INSTITUTIONS",
      title: "Digital remittance and banking software services",
      description:
        "Connect your platform to our global payments infrastructure.",
      cta: "Learn more",
      gradient: "from-blue-50 to-indigo-50",
    },
    {
      category: "FOR ENTERPRISES",
      title: "Enterprise solutions",
      description:
        "Manage high-volume international payments and get special rates.",
      cta: "Talk to sales",
      gradient: "from-purple-50 to-pink-50",
    },
    {
      category: "FOR PARTNERS",
      title: "Partner program",
      description:
        "Recommend our platform and earn commissions for each client.",
      cta: "Join the program",
      gradient: "from-emerald-50 to-teal-50",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Solutions for every type of business
          </h2>
          <p className="text-xl text-slate-600">
            From startups to multinational companies, we have the perfect solution
            for your needs
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br ${solution.gradient} rounded-2xl p-8 border-2 border-slate-200 hover:border-[#FB3A7C] transition-all hover:shadow-xl`}
            >
              <div className="mb-4">
                <span className="text-xs font-bold text-[#FB3A7C] tracking-wider">
                  {solution.category}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
                {solution.title}
              </h3>

              <p className="text-slate-600 mb-8 leading-relaxed">
                {solution.description}
              </p>

              <button className="group/btn inline-flex items-center gap-2 text-[#FB3A7C] font-semibold hover:gap-3 transition-all">
                {solution.cta}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
