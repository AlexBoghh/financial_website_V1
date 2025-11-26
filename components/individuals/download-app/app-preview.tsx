"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const screenshots = [
  {
    title: "Send Money",
    description: "Fast and easy transfers to loved ones worldwide",
    features: [
      "Choose from 120+ countries",
      "Real-time exchange rates",
      "Multiple delivery options",
      "Instant transfer tracking",
    ],
  },
  {
    title: "Track Transfers",
    description: "Know exactly where your money is at all times",
    features: [
      "Live status updates",
      "Push notifications",
      "Delivery confirmation",
      "Transfer history",
    ],
  },
  {
    title: "Manage Recipients",
    description: "Save your frequent recipients for faster sending",
    features: [
      "Add unlimited recipients",
      "Quick repeat transfers",
      "Secure data storage",
      "Easy profile management",
    ],
  },
];

export default function AppPreview() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Designed for Simplicity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            A beautiful, intuitive interface that makes sending money to
            family and friends effortless. Every feature is designed with you in mind.
          </motion.p>
        </div>

        {/* Screenshots grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {screenshots.map((screen, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 hover:border-[#AE0059]/30 hover:shadow-xl transition-all duration-300"
            >
              {/* Mock phone screen */}
              <div className="relative mx-auto w-full max-w-[200px] h-[350px] bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-2xl border-4 border-gray-800 shadow-lg mb-6 overflow-hidden">
                <div className="absolute inset-0 bg-white m-1 rounded-xl">
                  {/* Header */}
                  <div className="bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] text-white p-4 text-center">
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
                      <div className="h-4 bg-[#AE0059]/20 rounded w-full" />
                    </div>

                    <div className="bg-gray-100 rounded-lg p-3 space-y-2">
                      <div className="h-2 bg-gray-300 rounded-full w-1/2" />
                      <div className="h-4 bg-gray-200 rounded w-full" />
                    </div>

                    <div className="flex gap-2">
                      <div className="flex-1 h-8 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-lg" />
                      <div className="flex-1 h-8 bg-gray-200 rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {screen.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                {screen.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {screen.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12 md:mt-16"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 md:gap-8 bg-white rounded-2xl px-6 md:px-8 py-6 border border-gray-200 shadow-sm">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#AE0059]">4.9/5</div>
              <div className="text-xs md:text-sm text-gray-600">App Store Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden md:block" />
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#AE0059]">2M+</div>
              <div className="text-xs md:text-sm text-gray-600">Downloads</div>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden md:block" />
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#AE0059]">120+</div>
              <div className="text-xs md:text-sm text-gray-600">Countries</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
