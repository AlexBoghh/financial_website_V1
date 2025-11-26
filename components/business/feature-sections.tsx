"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function FeatureSections() {
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = sectionsRef.current?.querySelectorAll(".feature-section");

      sections?.forEach((section) => {
        gsap.from(section.children, {
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        });
      });
    }, sectionsRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "Receive payments in different currencies",
      description:
        "Get local account numbers in GBP, EUR, USD and more. Receive payments as if you were a local business in each country.",
      benefits: [
        "Accounts in 10+ currencies",
        "No fees for receiving payments",
        "Same-day settlement available",
      ],
      cta: "Open account",
      image: "right",
      mockupType: "accounts",
    },
    {
      title: "Send fast, simple, and global payments",
      description:
        "Pay suppliers and employees worldwide with real exchange rates and transparent fees.",
      benefits: [
        "Send to 160+ countries",
        "Instant transfers available",
        "Real-time tracking",
      ],
      cta: "Learn more",
      image: "left",
      mockupType: "send",
    },
    {
      title: "Explore more features to grow your business",
      description:
        "Manage all your international money from one place with tools designed for global businesses.",
      benefits: [
        "Corporate cards for your team",
        "API to automate payments",
        "Accounting software integrations",
      ],
      cta: "See all features",
      image: "right",
      mockupType: "features",
    },
  ];

  const renderMockup = (type: string) => {
    if (type === "accounts") {
      return (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-8">
          <div className="space-y-4">
            <div className="text-sm font-semibold text-slate-600 mb-6">
              Your accounts
            </div>
            {["GBP", "EUR", "USD"].map((currency, idx) => (
              <div
                key={currency}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FB3A7C]/20 to-blue-500/20 flex items-center justify-center font-bold text-slate-700">
                    {["🇬🇧", "🇪🇺", "🇺🇸"][idx]}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{currency}</div>
                    <div className="text-sm text-slate-500">
                      {currency === "GBP" && "GB29 NWBK 6016 1331"}
                      {currency === "EUR" && "DE89 3704 0044 0532"}
                      {currency === "USD" && "Account: 1234567890"}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-slate-900">
                    {currency === "GBP" && "£8,430"}
                    {currency === "EUR" && "€12,180"}
                    {currency === "USD" && "$24,650"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (type === "send") {
      return (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-8">
          <div className="space-y-6">
            <div className="text-sm font-semibold text-slate-600">
              New payment
            </div>

            <div>
              <label className="text-sm text-slate-600 mb-2 block">You send</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value="10,000.00"
                  readOnly
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-900"
                />
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-600">
                  USD
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-10 h-10 rounded-full bg-[#FB3A7C] flex items-center justify-center text-white">
                ↓
              </div>
            </div>

            <div>
              <label className="text-sm text-slate-600 mb-2 block">
                Recipient gets
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value="7,900.00"
                  readOnly
                  className="flex-1 px-4 py-3 bg-[#FB3A7C]/5 border border-[#FB3A7C]/20 rounded-lg font-semibold text-slate-900"
                />
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-600">
                  GBP
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Exchange rate</span>
                <span className="font-semibold text-slate-900">1 USD = 0.79 GBP</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Fee</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
            </div>

            <Link href="/business/contact-sales" className="w-full py-4 bg-[#FB3A7C] text-white font-semibold rounded-lg hover:bg-[#E5326B] transition-all block text-center">
              Continue
            </Link>
          </div>
        </div>
      );
    }

    // features mockup
    return (
      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: "💳", title: "Tarjetas", color: "from-purple-500/10 to-indigo-500/10" },
          { icon: "🔗", title: "API", color: "from-blue-500/10 to-cyan-500/10" },
          { icon: "📊", title: "Informes", color: "from-[#FB3A7C]/10 to-rose-500/10" },
          { icon: "⚡", title: "Automatización", color: "from-emerald-500/10 to-teal-500/10" },
        ].map((item) => (
          <div
            key={item.title}
            className={`bg-gradient-to-br ${item.color} rounded-xl p-6 border border-slate-200`}
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <div className="font-semibold text-slate-900">{item.title}</div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div ref={sectionsRef} className="bg-white">
      {features.map((feature, index) => (
        <section
          key={index}
          className={`feature-section py-24 ${
            index % 2 === 0 ? "bg-white" : "bg-slate-50"
          }`}
        >
          <div className="container mx-auto px-6">
            <div
              className={`grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto ${
                feature.image === "left" ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Content */}
              <div className={feature.image === "left" ? "lg:col-start-2" : ""}>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                  {feature.title}
                </h2>
                <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                  {feature.description}
                </p>

                <ul className="space-y-4 mb-8">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-lg text-slate-700">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/business/contact-sales" className="group inline-flex items-center gap-2 px-6 py-3 bg-[#FB3A7C] text-white font-semibold rounded-lg hover:bg-[#E5326B] transition-all">
                  {feature.cta}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Mockup */}
              <div className={feature.image === "left" ? "lg:col-start-1 lg:row-start-1" : ""}>
                {renderMockup(feature.mockupType)}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
