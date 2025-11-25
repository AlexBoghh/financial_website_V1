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
      const cards = cardsRef.current?.children;
      if (!cards || cards.length === 0) return;

      gsap.fromTo(cards,
        { y: 60, opacity: 0 },
        {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
          },
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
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
    },
    {
      category: "FOR ENTERPRISES",
      title: "Enterprise solutions",
      description:
        "Manage high-volume international payments and get special rates.",
      cta: "Talk to sales",
    },
    {
      category: "FOR PARTNERS",
      title: "Partner program",
      description:
        "Recommend our platform and earn commissions for each client.",
      cta: "Join the program",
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
              className="group bg-white rounded-2xl p-8 border border-slate-200 hover:border-[#1a4d2e] transition-all hover:shadow-lg flex flex-col h-full"
            >
              <div className="mb-4">
                <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">
                  {solution.category}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
                {solution.title}
              </h3>

              <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                {solution.description}
              </p>

              <button className="group/btn inline-flex items-center gap-2 text-[#1a4d2e] font-semibold hover:gap-3 transition-all mt-auto">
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
