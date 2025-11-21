"use client";

import { motion } from "framer-motion";
import { Building2, CreditCard, Wallet, Globe } from "lucide-react";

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
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Flexible Payment Options
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the payment method that works best for your business. Fund your transfers instantly or schedule for later.
          </p>
        </motion.div>

        {/* Methods Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {methods.map((method, index) => (
            <motion.div
              key={method.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 border border-gray-200 p-6 rounded-2xl hover:border-gray-300 transition-colors"
            >
              <div className="w-12 h-12 bg-[#2d5f3f] rounded-xl flex items-center justify-center mb-4">
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{method.name}</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{method.description}</p>

              <div className="space-y-2">
                <div className="text-xs text-gray-500">
                  <span className="font-medium">Processing:</span> {method.time}
                </div>
                <div className="text-xs text-gray-500">
                  <span className="font-medium">Best for:</span> {method.bestFor}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
