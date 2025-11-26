"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";
import * as FlagIcons from "country-flag-icons/react/3x2";
import { containerVariants, cardVariants } from "@/lib/animations";

const majorCurrencies = [
  { code: "USD", name: "US Dollar", country: "US" },
  { code: "EUR", name: "Euro", country: "EU" },
  { code: "GBP", name: "British Pound", country: "GB" },
  { code: "JPY", name: "Japanese Yen", country: "JP" },
  { code: "CHF", name: "Swiss Franc", country: "CH" },
  { code: "CAD", name: "Canadian Dollar", country: "CA" },
  { code: "AUD", name: "Australian Dollar", country: "AU" },
  { code: "NZD", name: "New Zealand Dollar", country: "NZ" },
];

const popularCurrencies = [
  { code: "CNY", name: "Chinese Yuan", country: "CN" },
  { code: "INR", name: "Indian Rupee", country: "IN" },
  { code: "SGD", name: "Singapore Dollar", country: "SG" },
  { code: "HKD", name: "Hong Kong Dollar", country: "HK" },
  { code: "SEK", name: "Swedish Krona", country: "SE" },
  { code: "NOK", name: "Norwegian Krone", country: "NO" },
  { code: "DKK", name: "Danish Krone", country: "DK" },
  { code: "PLN", name: "Polish Zloty", country: "PL" },
  { code: "CZK", name: "Czech Koruna", country: "CZ" },
  { code: "HUF", name: "Hungarian Forint", country: "HU" },
  { code: "TRY", name: "Turkish Lira", country: "TR" },
  { code: "ZAR", name: "South African Rand", country: "ZA" },
  { code: "BRL", name: "Brazilian Real", country: "BR" },
  { code: "MXN", name: "Mexican Peso", country: "MX" },
  { code: "AED", name: "UAE Dirham", country: "AE" },
  { code: "THB", name: "Thai Baht", country: "TH" },
];

export default function CurrencyCoverage() {
  const [searchTerm, setSearchTerm] = useState("");

  const allCurrencies = [...majorCurrencies, ...popularCurrencies];
  const filteredCurrencies = searchTerm
    ? allCurrencies.filter(
        (currency) =>
          currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          currency.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allCurrencies;

  return (
    <section className="py-16 md:py-24 bg-white">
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
            120+ Currency Pairs Available
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Trade any major, minor, or exotic currency pair. We support comprehensive
            global coverage for your business needs.
          </motion.p>
        </div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="max-w-xl mx-auto mb-8 md:mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search currencies (e.g., USD, Euro, Yen...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 md:py-4 border-2 border-gray-200 rounded-xl focus:border-[#2d5f3f] focus:outline-none transition-colors text-gray-900 placeholder-gray-400 bg-white"
            />
          </div>
        </motion.div>

        {/* Major currencies section */}
        <div className="mb-10 md:mb-16">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Major Currencies
          </motion.h3>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {majorCurrencies
              .filter(
                (currency) =>
                  !searchTerm ||
                  currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  currency.name.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((currency) => {
                const FlagComponent = FlagIcons[currency.country as keyof typeof FlagIcons];
                return (
                  <motion.div
                    key={currency.code}
                    variants={cardVariants}
                    className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-4 md:p-6 hover:border-[#2d5f3f] hover:shadow-lg transition-all duration-300 cursor-pointer group will-change-transform"
                  >
                    <div className="w-10 h-7 md:w-12 md:h-8 mb-2 md:mb-3 rounded overflow-hidden shadow-sm">
                      {FlagComponent && <FlagComponent />}
                    </div>
                    <div className="font-bold text-gray-900 text-base md:text-lg mb-1 group-hover:text-[#2d5f3f] transition-colors">
                      {currency.code}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600">{currency.name}</div>
                  </motion.div>
                );
              })}
          </motion.div>
        </div>

        {/* Popular currencies section */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Popular Currencies
          </motion.h3>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {popularCurrencies
              .filter(
                (currency) =>
                  !searchTerm ||
                  currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  currency.name.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((currency) => {
                const FlagComponent = FlagIcons[currency.country as keyof typeof FlagIcons];
                return (
                  <motion.div
                    key={currency.code}
                    variants={cardVariants}
                    className="bg-white border border-gray-200 rounded-xl p-4 md:p-6 hover:border-[#2d5f3f] hover:shadow-md transition-all duration-300 cursor-pointer group will-change-transform"
                  >
                    <div className="w-10 h-7 md:w-12 md:h-8 mb-2 md:mb-3 rounded overflow-hidden shadow-sm">
                      {FlagComponent && <FlagComponent />}
                    </div>
                    <div className="font-bold text-gray-900 text-sm md:text-base mb-1 group-hover:text-[#2d5f3f] transition-colors">
                      {currency.code}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600">{currency.name}</div>
                  </motion.div>
                );
              })}
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="text-center mt-8 md:mt-12"
        >
          <p className="text-sm md:text-base text-gray-600">
            Don't see your currency?{" "}
            <a
              href="/business/contact-sales"
              className="text-[#2d5f3f] font-semibold hover:underline"
            >
              Contact us
            </a>{" "}
            to discuss additional currency pairs and custom solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
