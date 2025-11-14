"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Lock, CheckCircle, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function SecurityBadges() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(badgesRef.current?.children || [], {
        scrollTrigger: {
          trigger: badgesRef.current,
          start: "top 80%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "back.out(1.7)",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const badges = [
    {
      icon: Shield,
      title: "FCA Regulated",
      description: "Authorized by the Financial Conduct Authority",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Award,
      title: "Trustpilot Excellent",
      description: "4.9/5 stars from 10,000+ reviews",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Lock,
      title: "Bank-Level Security",
      description: "256-bit encryption & 2FA protection",
      color: "from-purple-500 to-violet-600",
    },
    {
      icon: CheckCircle,
      title: "KYC & AML Compliant",
      description: "Fully compliant with global standards",
      color: "from-[#88B04B] to-[#6FA832]",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Your Money is Safe with Us
          </h2>
          <p className="text-xl text-slate-600">
            We comply fully with global regulatory standards such as KYC, AML, and CFT
          </p>
        </div>

        {/* Badges Grid */}
        <div
          ref={badgesRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
        >
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 border-2 border-slate-200 hover:border-transparent hover:shadow-xl transition-all"
              >
                {/* Gradient border on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${badge.color} opacity-0 group-hover:opacity-100 transition-opacity -z-10`}
                  style={{ padding: "2px" }}
                >
                  <div className="w-full h-full bg-white rounded-2xl" />
                </div>

                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${badge.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {badge.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Statement */}
        <div className="mt-16 max-w-4xl mx-auto text-center">
          <p className="text-slate-600 leading-relaxed">
            Your funds are protected with enterprise-grade security. We use industry-leading
            encryption, secure data storage, and comply with all international financial regulations
            to ensure your money stays safe at all times.
          </p>
        </div>
      </div>
    </section>
  );
}
