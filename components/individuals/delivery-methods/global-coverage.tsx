"use client";

import { MapPin, Building2, Banknote, Smartphone } from "lucide-react";
import * as Flags from 'country-flag-icons/react/3x2';

const coverageData = [
  {
    method: "Account Transfer",
    icon: Building2,
    countries: 65,
    details: "Available in most major countries with direct bank transfers"
  },
  {
    method: "Cash Payout",
    icon: Banknote,
    countries: 40,
    details: "30,000+ pickup locations across 40 countries"
  },
  {
    method: "Mobile Wallet",
    icon: Smartphone,
    countries: 25,
    details: "Supporting M-Pesa, bKash, GCash, and more"
  }
];

const popularCountries = [
  { code: "US", name: "United States", methods: ["Account", "Cash", "Mobile"] },
  { code: "GB", name: "United Kingdom", methods: ["Account", "Cash"] },
  { code: "IN", name: "India", methods: ["Account", "Cash", "Mobile"] },
  { code: "PH", name: "Philippines", methods: ["Account", "Cash", "Mobile"] },
  { code: "MX", name: "Mexico", methods: ["Account", "Cash"] },
  { code: "BR", name: "Brazil", methods: ["Account", "Cash"] },
  { code: "NG", name: "Nigeria", methods: ["Account", "Cash", "Mobile"] },
  { code: "KE", name: "Kenya", methods: ["Account", "Cash", "Mobile"] },
  { code: "PK", name: "Pakistan", methods: ["Account", "Cash", "Mobile"] },
  { code: "BD", name: "Bangladesh", methods: ["Account", "Cash", "Mobile"] },
  { code: "EG", name: "Egypt", methods: ["Account", "Cash"] },
  { code: "ZA", name: "South Africa", methods: ["Account", "Cash"] },
  { code: "CA", name: "Canada", methods: ["Account", "Cash"] },
  { code: "AU", name: "Australia", methods: ["Account", "Cash"] },
  { code: "AE", name: "UAE", methods: ["Account", "Cash"] },
  { code: "SA", name: "Saudi Arabia", methods: ["Account", "Cash"] },
  { code: "DE", name: "Germany", methods: ["Account", "Cash"] },
  { code: "FR", name: "France", methods: ["Account", "Cash"] },
  { code: "IT", name: "Italy", methods: ["Account", "Cash"] },
  { code: "ES", name: "Spain", methods: ["Account", "Cash"] },
  { code: "CN", name: "China", methods: ["Account", "Mobile"] },
  { code: "JP", name: "Japan", methods: ["Account"] },
  { code: "KR", name: "South Korea", methods: ["Account"] },
  { code: "SG", name: "Singapore", methods: ["Account", "Mobile"] },
  { code: "TH", name: "Thailand", methods: ["Account", "Cash"] },
  { code: "VN", name: "Vietnam", methods: ["Account", "Cash"] },
  { code: "ID", name: "Indonesia", methods: ["Account", "Cash", "Mobile"] },
  { code: "MY", name: "Malaysia", methods: ["Account", "Cash"] },
  { code: "GH", name: "Ghana", methods: ["Account", "Cash", "Mobile"] },
  { code: "UG", name: "Uganda", methods: ["Account", "Cash", "Mobile"] },
  { code: "TZ", name: "Tanzania", methods: ["Account", "Cash", "Mobile"] },
  { code: "RW", name: "Rwanda", methods: ["Account", "Cash", "Mobile"] },
  { code: "CO", name: "Colombia", methods: ["Account", "Cash"] },
  { code: "AR", name: "Argentina", methods: ["Account", "Cash"] },
  { code: "CL", name: "Chile", methods: ["Account", "Cash"] },
  { code: "PE", name: "Peru", methods: ["Account", "Cash"] }
];

export default function GlobalCoverage() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full mb-6">
            <MapPin className="w-4 h-4 text-[#AE0059]" />
            <span className="text-gray-700 text-sm font-medium">Global Coverage</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Send Money Worldwide
          </h2>
          <p className="text-xl text-gray-600">
            Our extensive network ensures your money reaches your loved ones, no matter where they are.
          </p>
        </div>

        {/* Coverage Stats */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {coverageData.map((item, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-[#AE0059]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.method}</h3>
              <div className="text-4xl font-bold bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] bg-clip-text text-transparent mb-3">
                {item.countries}+
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{item.details}</p>
            </div>
          ))}
        </div>

        {/* Popular Countries */}
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Destinations</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {popularCountries.map((country, index) => {
              const FlagComponent = Flags[country.code as keyof typeof Flags];
              return (
                <div
                  key={index}
                  className="group relative flex flex-col items-center gap-2 px-3 py-4 bg-white rounded-xl border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="w-12 h-8 rounded overflow-hidden shadow-sm group-hover:scale-110 transition-transform flex items-center justify-center">
                    {FlagComponent && <FlagComponent className="w-full h-full block" style={{ display: 'block' }} />}
                  </div>
                  <span className="text-gray-900 font-semibold text-xs text-center leading-tight">{country.name}</span>
                  <div className="flex gap-1 flex-wrap justify-center mt-1">
                    {country.methods.map((method, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r from-[#AE0059]/10 to-[#FB9D0C]/10 text-gray-600 font-medium"
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <p className="text-gray-600 mb-4">And many more destinations worldwide</p>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-xl font-semibold hover:shadow-xl transition-all">
              View All 120+ Countries
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
