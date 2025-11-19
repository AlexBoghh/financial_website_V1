"use client";

import { motion } from "framer-motion";

export default function SpotFXDemo() {
  return (
    <div className="relative rounded-2xl bg-gradient-to-br from-white to-gray-50 p-6 shadow-xl border border-gray-200">
      <div className="space-y-4">
        {/* Live Rate Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Live Rate</p>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-gray-900">1.2847</p>
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xs text-green-600 font-medium"
              >
                +0.12%
              </motion.p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 rounded-lg">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full"
            />
            <p className="text-xs text-white font-medium">Live</p>
          </div>
        </div>

        {/* Exchange Interface */}
        <div className="space-y-2">
          <div className="bg-white border border-gray-200 rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-500">You Send</p>
              <p className="text-xs font-medium text-gray-700">GBP</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">100,000</p>
          </div>

          <div className="flex justify-center -my-1 relative z-10">
            <motion.div
              animate={{ rotate: [0, 180, 180, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              className="w-8 h-8 bg-[#2d5f3f] rounded-full flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </motion.div>
          </div>

          <div className="bg-gradient-to-br from-[#2d5f3f]/5 to-[#1a4d2e]/5 border border-[#2d5f3f]/20 rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-500">You Receive</p>
              <p className="text-xs font-medium text-gray-700">USD</p>
            </div>
            <p className="text-2xl font-bold text-[#2d5f3f]">128,470</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-xs text-gray-500 mb-1">Fee</p>
            <p className="text-sm font-semibold text-gray-900">£0</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-xs text-gray-500 mb-1">Arrival</p>
            <p className="text-sm font-semibold text-gray-900">Same Day</p>
          </div>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 bg-gradient-to-r from-[#2d5f3f] to-[#1a4d2e] text-white font-semibold rounded-xl shadow-lg"
        >
          Execute Trade
        </motion.button>
      </div>
    </div>
  );
}
