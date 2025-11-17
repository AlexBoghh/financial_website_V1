"use client";

import { Building2, Banknote, Smartphone } from "lucide-react";

const methods = [
  {
    icon: Building2,
    title: "Account Transfer",
    description: "Direct bank-to-bank transfer",
    features: [
      "Instant to most banks",
      "Secure & tracked",
      "Available 24/7",
      "No cash handling"
    ],
    speed: "Instant - 24 hours",
    countries: "65+ countries"
  },
  {
    icon: Banknote,
    title: "Cash Payout",
    description: "Collect cash at pickup locations",
    features: [
      "30,000+ locations",
      "No bank account needed",
      "Same-day pickup",
      "Valid ID required"
    ],
    speed: "Ready in minutes",
    countries: "40+ countries"
  },
  {
    icon: Smartphone,
    title: "Mobile Wallet",
    description: "Send directly to mobile money",
    features: [
      "M-Pesa, bKash & more",
      "Instant delivery",
      "No fees for recipient",
      "Easy mobile access"
    ],
    speed: "Instant",
    countries: "25+ countries"
  }
];

export default function DeliveryMethods() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose How Your Money Arrives
          </h2>
          <p className="text-xl text-gray-600">
            Three convenient ways to send money. Pick the method that works best for your recipient.
          </p>
        </div>

        {/* Methods Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {methods.map((method, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:border-[#AE0059]/20 transition-all duration-300"
            >
              <div className="p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-6">
                  <method.icon className="w-7 h-7 text-[#AE0059]" />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-6">{method.description}</p>

                {/* Features List */}
                <ul className="space-y-3 mb-6">
                  {method.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#AE0059]/10 flex items-center justify-center">
                        <svg className="w-3 h-3 text-[#AE0059]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Meta Info */}
                <div className="pt-6 border-t border-gray-100 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Speed</span>
                    <span className="font-semibold text-gray-900">{method.speed}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Coverage</span>
                    <span className="font-semibold text-gray-900">{method.countries}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
