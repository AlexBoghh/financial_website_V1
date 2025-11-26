"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const screenshots = [
  {
    title: "Dashboard",
    description: "View all your accounts and recent transactions at a glance",
    features: [
      "Multi-currency balance overview",
      "Recent transaction history",
      "Quick action shortcuts",
      "Real-time exchange rates",
    ],
  },
  {
    title: "Send Money",
    description: "Fast and secure international transfers with live tracking",
    features: [
      "Saved beneficiary templates",
      "Live exchange rate calculator",
      "Transfer status tracking",
      "Instant notifications",
    ],
  },
  {
    title: "Analytics",
    description: "Comprehensive insights into your payment activity",
    features: [
      "Spending breakdown by currency",
      "Monthly transaction reports",
      "Exchange rate trends",
      "Export to PDF/CSV",
    ],
  },
];

export default function AppPreview() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Designed for Simplicity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            A beautiful, intuitive interface that makes managing international
            payments effortless. Every feature is designed with you in mind.
          </motion.p>
        </div>

        {/* Screenshots grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-4 md:gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {screenshots.map((screen, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white rounded-2xl p-5 md:p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300 will-change-transform"
            >
              {/* Mock phone screen */}
              <div className="relative mx-auto w-full max-w-[200px] h-[350px] bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-2xl border-4 border-gray-800 shadow-lg mb-6 overflow-hidden">
                <div className="absolute inset-0 bg-white m-1 rounded-xl">
                  {/* Header */}
                  <div className="bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] text-white p-4 text-center">
                    <div className="text-sm font-semibold">{screen.title}</div>
                  </div>

                  {/* Content area */}
                  <div className="p-4 space-y-3">
                    {/* Simulated UI elements */}
                    <div className="h-2 bg-gray-200 rounded-full w-3/4" />
                    <div className="h-2 bg-gray-200 rounded-full w-full" />
                    <div className="h-2 bg-gray-200 rounded-full w-2/3" />

                    <div className="bg-gray-100 rounded-lg p-3 space-y-2">
                      <div className="h-2 bg-gray-300 rounded-full w-1/2" />
                      <div className="h-4 bg-[#2d5f3f]/20 rounded w-full" />
                    </div>

                    <div className="bg-gray-100 rounded-lg p-3 space-y-2">
                      <div className="h-2 bg-gray-300 rounded-full w-1/2" />
                      <div className="h-4 bg-gray-200 rounded w-full" />
                    </div>

                    <div className="flex gap-2">
                      <div className="flex-1 h-8 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-lg" />
                      <div className="flex-1 h-8 bg-gray-200 rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">
                {screen.title}
              </h3>
              <p className="text-gray-600 mb-3 md:mb-4 text-xs md:text-sm">
                {screen.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {screen.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3 h-3 md:w-4 md:h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-xs md:text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional info - Fixed for mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="mt-10 md:mt-16"
        >
          <div className="grid grid-cols-3 gap-2 md:gap-0 md:inline-flex md:items-center md:mx-auto md:gap-8 bg-white rounded-2xl p-4 md:px-8 md:py-6 border border-gray-200 shadow-sm max-w-md md:max-w-none mx-auto">
            <div className="text-center">
              <div className="text-xl md:text-3xl font-bold text-[#2d5f3f]">4.8/5</div>
              <div className="text-xs md:text-sm text-gray-600">App Store Rating</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-200" />
            <div className="text-center">
              <div className="text-xl md:text-3xl font-bold text-[#2d5f3f]">500K+</div>
              <div className="text-xs md:text-sm text-gray-600">Downloads</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-200" />
            <div className="text-center">
              <div className="text-xl md:text-3xl font-bold text-[#2d5f3f]">50+</div>
              <div className="text-xs md:text-sm text-gray-600">Countries</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
