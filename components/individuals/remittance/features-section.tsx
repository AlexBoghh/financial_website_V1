"use client";

import { Banknote, Globe2, Lock, Smartphone, TrendingUp, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Settlement",
    description: "Money arrives in seconds, not days. Real-time transfers to bank accounts and mobile wallets worldwide."
  },
  {
    icon: Globe2,
    title: "Global Coverage",
    description: "Send money to 65+ countries with 120+ currency support across Europe, Asia, Africa, and the Americas."
  },
  {
    icon: Banknote,
    title: "Zero Hidden Fees",
    description: "Transparent pricing with no exchange rate markups or surprise charges. What you see is what you pay."
  },
  {
    icon: TrendingUp,
    title: "Real Exchange Rates",
    description: "Get the mid-market exchange rate every time. No inflated rates like traditional banks."
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description: "FCA regulated with military-grade encryption. Your money and data are protected at every step."
  },
  {
    icon: Smartphone,
    title: "Mobile & Web Access",
    description: "Send money anytime, anywhere with our full-featured mobile app and web portal."
  }
];

export default function RemittanceFeatures() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose USI Money?
          </h2>
          <p className="text-xl text-gray-600">
            Fast, secure, and affordable international money transfers designed for sending money to family and friends.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-white border border-gray-200 rounded-2xl hover:shadow-xl hover:border-[#AE0059]/20 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-[#AE0059]" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
