"use client";

import { motion } from "framer-motion";
import {
  TrendingDown,
  Globe2,
  UserCircle,
  Zap,
  Shield,
  FileText
} from "lucide-react";

const benefits = [
  {
    icon: TrendingDown,
    title: "Competitive Exchange Rates",
    description: "Access institutional-grade FX rates with transparent pricing. Save significantly compared to traditional banks with our tight spreads and no hidden fees.",
  },
  {
    icon: Globe2,
    title: "120+ Currency Pairs",
    description: "Trade across all major, minor, and exotic currency pairs. From EUR/USD to emerging market currencies, we've got your global business covered.",
  },
  {
    icon: UserCircle,
    title: "Dedicated Account Manager",
    description: "Your personal FX specialist provides expert market insights, rate alerts, and strategic guidance tailored to your business needs.",
  },
  {
    icon: Zap,
    title: "Same-Day Execution",
    description: "Fast transaction processing with same-day settlements for major currency pairs. Lock in rates instantly and execute transfers within hours.",
  },
  {
    icon: Shield,
    title: "Risk Management Tools",
    description: "Protect your bottom line with forward contracts, limit orders, and hedging strategies. Mitigate FX volatility and plan with confidence.",
  },
  {
    icon: FileText,
    title: "Transparent Pricing",
    description: "Clear, upfront pricing with no hidden charges. You'll know exactly what you're paying before every transaction with detailed breakdowns.",
  },
];

export default function CorporateFXBenefits() {
  return (
    <section className="py-24 bg-gray-50">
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
            Why Choose Our Corporate FX Solutions?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Everything your business needs to manage international payments efficiently,
            cost-effectively, and with complete confidence.
          </motion.p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-700 mb-6">
            Join thousands of businesses optimizing their international payments
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No setup fees</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No monthly minimums</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Free onboarding support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
