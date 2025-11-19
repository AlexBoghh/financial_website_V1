"use client";

import { motion } from "framer-motion";
import { Search, MapPin, DollarSign } from "lucide-react";
import { useState } from "react";
import * as FlagIcons from "country-flag-icons/react/3x2";

// Sample countries (from Excel data)
const countries = [
  { name: "United States", code: "US", continent: "North America" },
  { name: "United Kingdom", code: "GB", continent: "Europe" },
  { name: "Australia", code: "AU", continent: "Oceania" },
  { name: "Canada", code: "CA", continent: "North America" },
  { name: "Germany", code: "DE", continent: "Europe" },
  { name: "France", code: "FR", continent: "Europe" },
  { name: "Japan", code: "JP", continent: "Asia" },
  { name: "Singapore", code: "SG", continent: "Asia" },
  { name: "Netherlands", code: "NL", continent: "Europe" },
  { name: "Italy", code: "IT", continent: "Europe" },
  { name: "Spain", code: "ES", continent: "Europe" },
  { name: "New Zealand", code: "NZ", continent: "Oceania" },
];

const currencies = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$" },
];

export default function CoverageExplorer() {
  const [activeTab, setActiveTab] = useState<"countries" | "currencies">("countries");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCountries = countries.filter(
    (country) =>
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCurrencies = currencies.filter(
    (currency) =>
      currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      currency.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="explorer" className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Explore Our Coverage
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Search through our supported countries and currencies to see where you can send money.
          </motion.p>
        </div>

        {/* Tab selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setActiveTab("countries")}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === "countries"
                  ? "bg-[#2d5f3f] text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <MapPin className="w-4 h-4" />
              Countries
            </button>
            <button
              onClick={() => setActiveTab("currencies")}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === "currencies"
                  ? "bg-[#2d5f3f] text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <DollarSign className="w-4 h-4" />
              Currencies
            </button>
          </div>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={activeTab === "countries" ? "Search countries..." : "Search currencies..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-[#2d5f3f] focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
            />
          </div>
        </motion.div>

        {/* Countries Grid */}
        {activeTab === "countries" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {filteredCountries.map((country, index) => {
              const FlagComponent = FlagIcons[country.code as keyof typeof FlagIcons];
              return (
                <motion.div
                  key={country.code}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: index * 0.02 }}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#2d5f3f] hover:shadow-lg transition-all duration-300 group cursor-pointer"
                >
                  <div className="w-12 h-8 mb-3 rounded overflow-hidden shadow-sm">
                    {FlagComponent && <FlagComponent />}
                  </div>
                  <div className="font-semibold text-gray-900 mb-1 group-hover:text-[#2d5f3f] transition-colors">
                    {country.name}
                  </div>
                  <div className="text-xs text-gray-500">{country.continent}</div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Currencies Grid */}
        {activeTab === "currencies" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {filteredCurrencies.map((currency, index) => (
              <motion.div
                key={currency.code}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: index * 0.02 }}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#2d5f3f] hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2d5f3f]/10 to-[#1a4d2e]/10 rounded-full flex items-center justify-center mb-3 text-xl font-bold text-[#2d5f3f]">
                  {currency.symbol}
                </div>
                <div className="font-bold text-gray-900 mb-1 group-hover:text-[#2d5f3f] transition-colors">
                  {currency.code}
                </div>
                <div className="text-sm text-gray-600">{currency.name}</div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* No results */}
        {((activeTab === "countries" && filteredCountries.length === 0) ||
          (activeTab === "currencies" && filteredCurrencies.length === 0)) && (
          <div className="text-center py-12">
            <p className="text-gray-500">No results found for "{searchTerm}"</p>
          </div>
        )}

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600">
            Showing a sample of available {activeTab}. For the complete list,{" "}
            <a href="/business/contact-sales" className="text-[#2d5f3f] font-semibold hover:underline">
              contact our team
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
