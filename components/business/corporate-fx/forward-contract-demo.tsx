"use client";

import { motion } from "framer-motion";
import AnimatedNumber from "@/components/ui/animated-number";

export default function ForwardContractDemo() {
  return (
    <div className="relative rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Contract Period</p>
            <p className="text-base font-semibold text-gray-900 mt-1">90 Days Forward</p>
          </div>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg">
            Active
          </span>
        </div>

        {/* Rate Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border border-gray-200 rounded-xl p-4 bg-gray-50"
        >
          <p className="text-xs text-gray-500 mb-2">Locked Exchange Rate</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-gray-900">
              <AnimatedNumber value={1.2845} decimals={4} />
            </p>
            <p className="text-sm text-gray-600">GBP → USD</p>
          </div>
        </motion.div>

        {/* Contract Details Grid */}
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white rounded-lg p-3 border border-gray-200"
          >
            <p className="text-xs text-gray-500 mb-1">Amount</p>
            <p className="text-sm font-semibold text-gray-900">£250K</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white rounded-lg p-3 border border-gray-200"
          >
            <p className="text-xs text-gray-500 mb-1">Settlement</p>
            <p className="text-sm font-semibold text-gray-900">Mar 15</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white rounded-lg p-3 border border-gray-200"
          >
            <p className="text-xs text-gray-500 mb-1">Fee</p>
            <p className="text-sm font-semibold text-gray-900">£0</p>
          </motion.div>
        </div>

        {/* Savings Badge */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="flex items-center justify-between pt-2"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#2d5f3f]/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-[#2d5f3f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Est. Savings vs Spot</p>
              <p className="text-sm font-bold text-[#2d5f3f]">£3,240</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
