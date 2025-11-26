"use client";

import { Building2, Banknote, Smartphone, Check, Clock, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";

const methods = [
  {
    id: "account",
    icon: Building2,
    title: "Account Transfer",
    subtitle: "Direct to bank account",
    description: "Funds deposited directly into recipient's bank account with secure tracking.",
    benefits: [
      "Instant to most banks worldwide",
      "Available 24/7, even on holidays",
      "No cash handling required"
    ],
    stats: [
      { label: "Speed", value: "Instant - 24h", icon: Clock },
      { label: "Coverage", value: "65+ countries", icon: Globe }
    ],
    featured: false
  },
  {
    id: "cash",
    icon: Banknote,
    title: "Cash Payout",
    subtitle: "Pickup at local agents",
    description: "Collect cash at over 30,000 locations worldwide. No bank account needed.",
    benefits: [
      "30,000+ pickup locations",
      "No bank account needed",
      "Same-day pickup available"
    ],
    stats: [
      { label: "Speed", value: "Ready in minutes", icon: Clock },
      { label: "Coverage", value: "40+ countries", icon: Globe }
    ],
    featured: true
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile Wallet",
    subtitle: "Direct to mobile money",
    description: "Send to M-Pesa, bKash, and more. Instant delivery with SMS confirmation.",
    benefits: [
      "Works with M-Pesa, bKash & more",
      "Instant delivery",
      "No fees for recipient"
    ],
    stats: [
      { label: "Speed", value: "Instant", icon: Clock },
      { label: "Coverage", value: "25+ countries", icon: Globe }
    ],
    featured: false
  }
];

export default function MethodsOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Three Ways to Deliver Money
          </h2>
          <p className="text-xl text-gray-600">
            Choose the delivery method that works best for your recipient's needs and location.
          </p>
        </div>

        {/* Methods Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {methods.map((method) => {
            const Icon = method.icon;

            if (method.featured) {
              return (
                <div key={method.id} className="rounded-3xl bg-white border-2 border-[#AE0059] hover:shadow-xl transition-all duration-300">
                  <div className="h-full flex flex-col p-8">
                    {/* Featured Badge */}
                    <div className="mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white">
                        Most Popular
                      </span>
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{method.title}</h3>
                    <p className="text-gray-600 mb-6">{method.subtitle}</p>

                    {/* Stats */}
                    <div className="space-y-3 mb-6">
                      {method.stats.map((stat, idx) => {
                        const StatIcon = stat.icon;
                        return (
                          <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
                            <StatIcon className="w-5 h-5 text-gray-600 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-xs text-gray-600">{stat.label}</div>
                              <div className="font-semibold text-gray-900 truncate">{stat.value}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 text-sm leading-relaxed mb-6">
                      {method.description}
                    </p>

                    {/* Benefits */}
                    <ul className="space-y-2 mb-8 flex-grow">
                      {method.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA - Outline with gradient on hover */}
                    <Link href="/individuals/download-app" className="group w-full px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 mt-auto hover:bg-gradient-to-r hover:from-[#AE0059] hover:to-[#FB9D0C] hover:text-white hover:border-transparent">
                      Choose This Method
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={method.id}
                className="rounded-3xl bg-white border-2 border-gray-200 hover:shadow-xl hover:border-gray-300 transition-all duration-300"
              >
                <div className="h-full flex flex-col p-8">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{method.title}</h3>
                  <p className="text-gray-600 mb-6">{method.subtitle}</p>

                  {/* Stats */}
                  <div className="space-y-3 mb-6">
                    {method.stats.map((stat, idx) => {
                      const StatIcon = stat.icon;
                      return (
                        <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
                          <StatIcon className="w-5 h-5 text-gray-600 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs text-gray-600">{stat.label}</div>
                            <div className="font-semibold text-gray-900 truncate">{stat.value}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 text-sm leading-relaxed mb-6">
                    {method.description}
                  </p>

                  {/* Benefits */}
                  <ul className="space-y-2 mb-8 flex-grow">
                    {method.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA - Outline with gradient on hover */}
                  <Link href="/individuals/download-app" className="group w-full px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 mt-auto hover:bg-gradient-to-r hover:from-[#AE0059] hover:to-[#FB9D0C] hover:text-white hover:border-transparent">
                    Choose This Method
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
