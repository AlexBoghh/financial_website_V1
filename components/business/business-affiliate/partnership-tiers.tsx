"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Bronze Partner",
    revenue: "Up to £50K/month",
    commission: "10%",
    features: [
      "10% revenue share on referrals",
      "Basic marketing materials",
      "Email support (24h response)",
      "Quarterly performance reviews",
      "Partner portal access",
    ],
    highlighted: false,
  },
  {
    name: "Silver Partner",
    revenue: "£50K - £200K/month",
    commission: "15%",
    features: [
      "15% revenue share on referrals",
      "Co-branded marketing materials",
      "Priority email & phone support",
      "Monthly performance reviews",
      "API integration support",
      "Dedicated partner manager",
    ],
    highlighted: true,
  },
  {
    name: "Gold Partner",
    revenue: "£200K+/month",
    commission: "20%",
    features: [
      "20% revenue share on referrals",
      "Full white-label solutions",
      "24/7 priority support",
      "Weekly strategic reviews",
      "Custom API integrations",
      "Dedicated account team",
      "Exclusive partner events",
      "Early access to new features",
    ],
    highlighted: false,
  },
];

export default function PartnershipTiers() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Partnership Tiers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Grow your earnings as your partnership expands. Higher tiers unlock
            increased revenue share and exclusive benefits.
          </motion.p>
        </div>

        {/* Tiers grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 border-2 transition-all duration-300 bg-white ${
                tier.highlighted
                  ? "border-[#2d5f3f] shadow-2xl scale-105"
                  : "border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[#2d5f3f] to-[#1a4d2e] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier name */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
              <p className="text-sm text-gray-600 mb-6">{tier.revenue}</p>

              {/* Commission */}
              <div className="mb-8">
                <div className="text-5xl font-bold text-[#2d5f3f] mb-2">
                  {tier.commission}
                </div>
                <div className="text-gray-600">revenue share</div>
              </div>

              {/* Features */}
              <ul className="space-y-4">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600">
            All partners start at Bronze level. Tier upgrades are automatic based on monthly referred transaction volume.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
