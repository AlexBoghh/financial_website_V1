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
import { containerVariants, cardVariants } from "@/lib/animations";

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
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Why Choose Our Corporate FX Solutions?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Everything your business needs to manage international payments efficiently,
            cost-effectively, and with complete confidence.
          </motion.p>
        </div>

        {/* Benefits grid - animate as a group */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 group will-change-transform"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-base md:text-lg text-gray-700 mb-4 md:mb-6">
            Join thousands of businesses optimizing their international payments
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <div className="flex items-center space-x-2 text-gray-600 text-sm md:text-base">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No setup fees</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600 text-sm md:text-base">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No monthly minimums</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600 text-sm md:text-base">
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
