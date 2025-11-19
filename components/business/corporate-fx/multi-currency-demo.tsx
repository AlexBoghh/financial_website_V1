"use client";

import { motion } from "framer-motion";

const currencies = [
  { code: "USD", name: "US Dollar", balance: "45,230.00", flag: "🇺🇸", change: "+2.3%" },
  { code: "EUR", name: "Euro", balance: "32,450.00", flag: "🇪🇺", change: "+1.8%" },
  { code: "GBP", name: "British Pound", balance: "28,670.00", flag: "🇬🇧", change: "-0.5%" },
];

export default function MultiCurrencyDemo() {
  return (
    <div className="relative rounded-2xl bg-gradient-to-br from-white to-gray-50 p-6 shadow-xl border border-gray-200">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Balance</p>
            <p className="text-2xl font-bold text-gray-900">£106,350</p>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-full flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </motion.div>
        </div>

        {/* Currency Accounts */}
        <div className="space-y-2">
          {currencies.map((currency, i) => (
            <motion.div
              key={currency.code}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-gray-200 rounded-xl p-3 hover:border-[#2d5f3f]/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{currency.flag}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{currency.code}</p>
                    <p className="text-xs text-gray-500">{currency.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">{currency.balance}</p>
                  <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    className={`text-xs font-medium ${
                      currency.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {currency.change}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="py-2 px-3 bg-[#2d5f3f] text-white text-xs font-medium rounded-lg"
          >
            Send
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="py-2 px-3 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-lg"
          >
            Convert
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="py-2 px-3 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-lg"
          >
            Receive
          </motion.button>
        </div>

        {/* API Integration Badge */}
        <div className="bg-gradient-to-r from-[#2d5f3f]/5 to-[#1a4d2e]/5 border border-[#2d5f3f]/20 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-xs font-medium text-gray-700">API Connected</p>
            </div>
            <p className="text-xs text-gray-500">Xero, QuickBooks</p>
          </div>
        </div>
      </div>
    </div>
  );
}
