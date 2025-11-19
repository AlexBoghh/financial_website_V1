"use client";

import { motion } from "framer-motion";
import { CalendarClock, TrendingUp, Wallet } from "lucide-react";
import ForwardContractDemo from "./forward-contract-demo";
import SpotFXDemo from "./spot-fx-demo";
import MultiCurrencyDemo from "./multi-currency-demo";

const features = [
  {
    icon: CalendarClock,
    title: "Forward Contracts & Hedging",
    description: "Lock in exchange rates for future transactions with forward contracts ranging from 1 day to 2 years. Protect your business from currency volatility and budget with certainty. Perfect for businesses with regular international payments or receivables.",
    benefits: [
      "Fix exchange rates up to 24 months in advance",
      "Protect profit margins from FX fluctuations",
      "Flexible contract sizes from £5,000 to £50M+",
      "Drawdown contracts for multiple payments"
    ],
    imageAlt: "Forward contract dashboard",
  },
  {
    icon: TrendingUp,
    title: "Spot FX & Market Orders",
    description: "Execute immediate currency exchanges at current market rates or set target rates with limit orders. Real-time pricing, instant execution, and 24/7 trading access for urgent business needs. Monitor live rates and execute when the time is right.",
    benefits: [
      "Real-time exchange rates updated every second",
      "Instant execution for same-day settlements",
      "Limit orders to automate at target rates",
      "Stop-loss orders for risk protection"
    ],
    imageAlt: "Spot FX trading interface",
  },
  {
    icon: Wallet,
    title: "Multi-Currency Accounts",
    description: "Hold, manage, and pay in 30+ currencies with dedicated business accounts. Receive local payments, pay suppliers in their currency, and eliminate unnecessary conversions. Full integration with your existing accounting systems.",
    benefits: [
      "Hold funds in EUR, USD, GBP, and 27+ more",
      "Receive payments with local account details",
      "Pay suppliers without conversion delays",
      "API integration for automated accounting"
    ],
    imageAlt: "Multi-currency wallet dashboard",
  },
];

export default function CorporateFXFeatures() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Powerful FX Tools for Your Business
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Comprehensive foreign exchange solutions designed for corporate treasurers
            and finance teams managing international operations.
          </motion.p>
        </div>

        {/* Features alternating layout */}
        <div className="space-y-32">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={isEven ? "lg:pr-8" : "lg:pl-8 lg:order-2"}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {feature.description}
                  </p>

                  <ul className="space-y-4">
                    {feature.benefits.map((benefit, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                        className="flex items-start"
                      >
                        <svg
                          className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-700 text-lg">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Interactive Demo */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={isEven ? "" : "lg:order-1"}
                >
                  {index === 0 && <ForwardContractDemo />}
                  {index === 1 && <SpotFXDemo />}
                  {index === 2 && <MultiCurrencyDemo />}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
