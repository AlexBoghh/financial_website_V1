"use client";

import { DollarSign, Shield, Zap, Globe, TrendingDown, HeadphonesIcon } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Zero Hidden Fees",
    description: "What you see is what you pay. No surprises, no hidden charges. Full transparency on every transaction."
  },
  {
    icon: Zap,
    title: "Instant Transfers",
    description: "Most transfers complete instantly. Your money reaches your loved ones in minutes, not days."
  },
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "FCA regulated with advanced encryption and multi-factor authentication. Your money is always protected."
  },
  {
    icon: Globe,
    title: "120+ Countries",
    description: "Send money anywhere in the world. Over 120 countries and 120+ currencies supported."
  },
  {
    icon: TrendingDown,
    title: "Real Exchange Rates",
    description: "Get the mid-market exchange rate with our low, transparent margin. No markup, no tricks."
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Our dedicated support team is always here to help via phone, email, WhatsApp, or live chat."
  }
];

export default function Benefits() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            The USI Money Advantage
          </h2>
          <p className="text-xl text-gray-600">
            Experience the benefits that make us the preferred choice for international money transfers.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-[#AE0059]/20"
              >
                {/* Subtle gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#AE0059]/5 to-[#FB9D0C]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />

                {/* Icon - Same style as Advanced Features */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-[#AE0059]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] bg-clip-text text-transparent mb-2">
              120+
            </div>
            <div className="text-sm text-gray-600">Countries Supported</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] bg-clip-text text-transparent mb-2">
              £0
            </div>
            <div className="text-sm text-gray-600">Setup Fees</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] bg-clip-text text-transparent mb-2">
              24/7
            </div>
            <div className="text-sm text-gray-600">Customer Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
