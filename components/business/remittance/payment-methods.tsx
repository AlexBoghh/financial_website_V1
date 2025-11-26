"use client";

import { motion } from "framer-motion";
import { Building2, CreditCard, Wallet, Globe } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const methods = [
  {
    icon: Building2,
    name: "Bank Transfer",
    description: "Direct bank transfers via SWIFT or local payment networks",
    time: "1-3 business days",
    bestFor: "Large payments, international transfers"
  },
  {
    icon: CreditCard,
    name: "Corporate Card",
    description: "Pay instantly using your corporate debit or credit card",
    time: "Instant",
    bestFor: "Urgent payments, quick settlements"
  },
  {
    icon: Wallet,
    name: "Wallet Balance",
    description: "Pre-fund your account and make instant payments anytime",
    time: "Instant",
    bestFor: "Regular payments, better rates"
  },
  {
    icon: Globe,
    name: "Local Payment Methods",
    description: "Use region-specific payment methods like SEPA, ACH, Faster Payments",
    time: "Same day",
    bestFor: "Regional payments, cost savings"
  }
];

export default function PaymentMethods() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Flexible Payment Options
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Choose the payment method that works best for your business. Fund your transfers instantly or schedule for later.
          </motion.p>
        </div>

        {/* Methods Grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {methods.map((method) => (
            <motion.div
              key={method.name}
              variants={cardVariants}
              className="bg-gray-50 border border-gray-200 p-4 md:p-6 rounded-2xl hover:border-gray-300 transition-colors will-change-transform"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#2d5f3f] rounded-xl flex items-center justify-center mb-3 md:mb-4">
                <method.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="text-sm md:text-lg font-bold text-gray-900 mb-1 md:mb-2">{method.name}</h3>
              <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4 leading-relaxed">{method.description}</p>

              <div className="space-y-1.5 md:space-y-2">
                <div className="text-[10px] md:text-xs text-gray-500">
                  <span className="font-medium">Processing:</span> {method.time}
                </div>
                <div className="text-[10px] md:text-xs text-gray-500">
                  <span className="font-medium">Best for:</span> {method.bestFor}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
