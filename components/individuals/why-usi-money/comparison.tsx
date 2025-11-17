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

export default function Comparison() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How We Compare
          </h2>
          <p className="text-xl text-gray-600">
            See why USI Money outperforms traditional banks and other money transfer services.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gray-200">
            {/* Table Header */}
            <div className="grid grid-cols-4 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white">
              <div className="p-6 font-bold text-lg">Features</div>
              <div className="p-6 text-center font-bold text-lg border-l border-white/20">
                USI Money
              </div>
              <div className="p-6 text-center font-bold text-lg border-l border-white/20">
                Traditional Banks
              </div>
              <div className="p-6 text-center font-bold text-lg border-l border-white/20">
                Other Services
              </div>
            </div>

            {/* Table Rows */}
            {comparisonData.map((row, index) => (
              <div
                key={index}
                className={`grid grid-cols-4 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <div className="p-6 font-semibold text-gray-900">{row.feature}</div>
                <div className="p-6 flex justify-center items-center border-l border-gray-200">
                  {row.usi ? (
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                </div>
                <div className="p-6 flex justify-center items-center border-l border-gray-200">
                  {row.banks ? (
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                </div>
                <div className="p-6 flex justify-center items-center border-l border-gray-200">
                  {row.others ? (
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                </div>
              </div>
            ))}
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
