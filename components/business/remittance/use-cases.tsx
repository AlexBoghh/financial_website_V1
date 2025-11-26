"use client";

import { motion } from "framer-motion";
import { Briefcase, Users2, Package, TrendingUp } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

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
    <section className="py-16 md:py-24 bg-gray-50">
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
            Solutions for Every Business Need
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Whether you're managing payroll, paying suppliers, or collecting revenue, we've got you covered.
          </motion.p>
        </div>

        {/* Use Cases Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-4 md:gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {useCases.map((useCase) => (
            <motion.div
              key={useCase.title}
              variants={cardVariants}
              className="bg-white border border-gray-200 p-5 md:p-8 rounded-2xl hover:shadow-lg transition-shadow will-change-transform"
            >
              <div className="flex items-start gap-4 md:gap-6">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-[#2d5f3f] rounded-xl flex items-center justify-center flex-shrink-0">
                  <useCase.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">{useCase.title}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-3 md:mb-4">{useCase.description}</p>
                  <ul className="space-y-1.5 md:space-y-2">
                    {useCase.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-[#2d5f3f] rounded-full flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
