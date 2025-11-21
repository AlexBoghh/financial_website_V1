"use client";

import { motion } from "framer-motion";
import { Briefcase, Users2, Package, TrendingUp } from "lucide-react";

const useCases = [
  {
    icon: Users2,
    title: "International Payroll",
    description: "Pay remote employees and contractors across multiple countries in their local currency. Automate recurring payroll with scheduled payments.",
    benefits: ["Multi-country payroll", "Local currency payments", "Automated scheduling"]
  },
  {
    icon: Package,
    title: "Supplier Payments",
    description: "Pay international suppliers and vendors efficiently. Track invoices, manage payment terms, and maintain healthy supplier relationships.",
    benefits: ["Invoice management", "Payment tracking", "Supplier portal"]
  },
  {
    icon: Briefcase,
    title: "Mass Payouts",
    description: "Send bulk payments for commissions, refunds, or distributions. Process thousands of payments in minutes with single-click approval.",
    benefits: ["Bulk processing", "CSV upload", "Quick approval"]
  },
  {
    icon: TrendingUp,
    title: "Revenue Collection",
    description: "Collect payments from global customers and partners. Accept multiple currencies and automatically convert to your base currency.",
    benefits: ["Multi-currency collection", "Auto-conversion", "Real-time tracking"]
  }
];

export default function UseCases() {
  return (
    <section className="py-24 bg-gray-50">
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
            Solutions for Every Business Need
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're managing payroll, paying suppliers, or collecting revenue, we've got you covered.
          </p>
        </motion.div>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white border border-gray-200 p-8 rounded-2xl hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-[#2d5f3f] rounded-xl flex items-center justify-center flex-shrink-0">
                  <useCase.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{useCase.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{useCase.description}</p>
                  <ul className="space-y-2">
                    {useCase.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-[#2d5f3f] rounded-full" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
