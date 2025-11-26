"use client";

import { Check, X } from "lucide-react";

const comparisonData = [
  { feature: "Zero Hidden Fees", usi: true, banks: false, others: false },
  { feature: "Real Exchange Rates", usi: true, banks: false, others: true },
  { feature: "Instant Transfers", usi: true, banks: false, others: true },
  { feature: "120+ Countries", usi: true, banks: false, others: true },
  { feature: "24/7 Customer Support", usi: true, banks: false, others: false },
  { feature: "FCA Regulated", usi: true, banks: true, others: false },
  { feature: "Mobile App (iOS & Android)", usi: true, banks: true, others: true },
  { feature: "Multi-Currency Wallets", usi: true, banks: false, others: true },
];

const providers = [
  { key: "usi", label: "USI Money" },
  { key: "banks", label: "Traditional Banks" },
  { key: "others", label: "Other Services" },
];

// Mobile card view - minimalist style
function MobileComparison() {
  return (
    <div className="flex flex-col gap-3">
      {comparisonData.map((row, index) => (
        <div
          key={index}
          className="bg-white rounded-xl border border-gray-200 overflow-hidden"
        >
          {/* Feature Name Header */}
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 text-sm">{row.feature}</h3>
          </div>

          {/* Provider Comparison */}
          <div className="divide-y divide-gray-100">
            {providers.map((provider) => {
              const value = row[provider.key as keyof typeof row];
              return (
                <div
                  key={provider.key}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <span className="text-gray-600 text-sm">{provider.label}</span>
                  {value ? (
                    <Check className="w-5 h-5 text-[#AE0059]" />
                  ) : (
                    <X className="w-5 h-5 text-gray-300" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// Desktop table view - minimalist style matching pricing page
function DesktopComparison() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-4 gap-4 p-6 bg-gray-50 border-b border-gray-200">
        <div className="font-semibold text-gray-900">Feature</div>
        <div className="text-center font-semibold text-gray-900">USI Money</div>
        <div className="text-center font-semibold text-gray-900">Traditional Banks</div>
        <div className="text-center font-semibold text-gray-900">Other Services</div>
      </div>

      {/* Table Rows */}
      {comparisonData.map((row, index) => (
        <div
          key={index}
          className={`grid grid-cols-4 gap-4 p-6 ${
            index !== comparisonData.length - 1 ? "border-b border-gray-200" : ""
          }`}
        >
          <div className="text-gray-700">{row.feature}</div>
          <div className="flex justify-center items-center">
            {row.usi ? (
              <Check className="w-5 h-5 text-[#AE0059]" />
            ) : (
              <X className="w-5 h-5 text-gray-300" />
            )}
          </div>
          <div className="flex justify-center items-center">
            {row.banks ? (
              <Check className="w-5 h-5 text-[#AE0059]" />
            ) : (
              <X className="w-5 h-5 text-gray-300" />
            )}
          </div>
          <div className="flex justify-center items-center">
            {row.others ? (
              <Check className="w-5 h-5 text-[#AE0059]" />
            ) : (
              <X className="w-5 h-5 text-gray-300" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Comparison() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            How We Compare
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            See why USI Money outperforms traditional banks and other money transfer services.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto">
          {/* Mobile View */}
          <div className="md:hidden">
            <MobileComparison />
          </div>

          {/* Desktop View */}
          <div className="hidden md:block">
            <DesktopComparison />
          </div>

          {/* Note */}
          <p className="text-center text-sm text-gray-500 mt-6">
            * Comparison based on typical offerings from major competitors as of 2025
          </p>
        </div>
      </div>
    </section>
  );
}
