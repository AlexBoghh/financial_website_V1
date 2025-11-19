"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const features = [
  { name: "Exchange Rate Markup", usi: "0.4-0.7%", banks: "3-5%", others: "1.5-2.5%" },
  { name: "Transfer Speed", usi: "Same day", banks: "3-5 days", others: "1-2 days" },
  { name: "Setup Fees", usi: "£0", banks: "£50-200", others: "£25-100" },
  { name: "Monthly Fees", usi: "£0", banks: "£15-50", others: "£10-30" },
  { name: "Dedicated Manager", usi: true, banks: false, others: false },
  { name: "24/7 Support", usi: true, banks: false, others: true },
  { name: "Real-Time Rates", usi: true, banks: false, others: true },
  { name: "Forward Contracts", usi: true, banks: true, others: false },
];

export default function Comparison() {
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
            How We Compare
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            See how USI FX stacks up against traditional banks and other FX providers.
          </motion.p>
        </div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-5 text-left text-sm font-semibold text-gray-600">Feature</th>
                  <th className="px-6 py-5 text-center bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e]">
                    <div className="text-white font-bold text-lg">USI FX</div>
                  </th>
                  <th className="px-6 py-5 text-center text-sm font-semibold text-gray-600">Traditional Banks</th>
                  <th className="px-6 py-5 text-center text-sm font-semibold text-gray-600">Other Providers</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{feature.name}</td>
                    <td className="px-6 py-4 text-center bg-green-50">
                      {typeof feature.usi === 'boolean' ? (
                        feature.usi ? (
                          <Check className="w-6 h-6 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-6 h-6 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-semibold text-[#2d5f3f]">{feature.usi}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof feature.banks === 'boolean' ? (
                        feature.banks ? (
                          <Check className="w-6 h-6 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-6 h-6 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{feature.banks}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof feature.others === 'boolean' ? (
                        feature.others ? (
                          <Check className="w-6 h-6 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-6 h-6 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{feature.others}</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500">
            * Comparison based on average market rates and fees as of 2025. Individual rates may vary.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
