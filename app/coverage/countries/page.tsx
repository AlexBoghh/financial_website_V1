"use client";

import { useState } from "react";
import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, MapPin, Clock, Shield } from "lucide-react";
import { DottedMap } from "@/components/ui/dotted-map";
import * as Flags from 'country-flag-icons/react/3x2';

// Country mapping with ISO codes
const countryData = [
  // Europe
  { name: "United Kingdom", code: "GB", region: "Europe" },
  { name: "Germany", code: "DE", region: "Europe" },
  { name: "France", code: "FR", region: "Europe" },
  { name: "Spain", code: "ES", region: "Europe" },
  { name: "Italy", code: "IT", region: "Europe" },
  { name: "Netherlands", code: "NL", region: "Europe" },
  { name: "Belgium", code: "BE", region: "Europe" },
  { name: "Switzerland", code: "CH", region: "Europe" },
  { name: "Austria", code: "AT", region: "Europe" },
  { name: "Portugal", code: "PT", region: "Europe" },
  { name: "Ireland", code: "IE", region: "Europe" },
  { name: "Sweden", code: "SE", region: "Europe" },
  { name: "Norway", code: "NO", region: "Europe" },
  { name: "Denmark", code: "DK", region: "Europe" },
  { name: "Finland", code: "FI", region: "Europe" },
  { name: "Poland", code: "PL", region: "Europe" },
  { name: "Czech Republic", code: "CZ", region: "Europe" },
  { name: "Greece", code: "GR", region: "Europe" },

  // Asia Pacific
  { name: "India", code: "IN", region: "Asia Pacific" },
  { name: "China", code: "CN", region: "Asia Pacific" },
  { name: "Japan", code: "JP", region: "Asia Pacific" },
  { name: "Singapore", code: "SG", region: "Asia Pacific" },
  { name: "Hong Kong", code: "HK", region: "Asia Pacific" },
  { name: "Philippines", code: "PH", region: "Asia Pacific" },
  { name: "Vietnam", code: "VN", region: "Asia Pacific" },
  { name: "Thailand", code: "TH", region: "Asia Pacific" },
  { name: "Indonesia", code: "ID", region: "Asia Pacific" },
  { name: "Malaysia", code: "MY", region: "Asia Pacific" },
  { name: "South Korea", code: "KR", region: "Asia Pacific" },
  { name: "Australia", code: "AU", region: "Asia Pacific" },
  { name: "New Zealand", code: "NZ", region: "Asia Pacific" },
  { name: "Pakistan", code: "PK", region: "Asia Pacific" },
  { name: "Bangladesh", code: "BD", region: "Asia Pacific" },
  { name: "Sri Lanka", code: "LK", region: "Asia Pacific" },
  { name: "Nepal", code: "NP", region: "Asia Pacific" },
  { name: "Taiwan", code: "TW", region: "Asia Pacific" },

  // Americas
  { name: "United States", code: "US", region: "Americas" },
  { name: "Canada", code: "CA", region: "Americas" },
  { name: "Mexico", code: "MX", region: "Americas" },
  { name: "Brazil", code: "BR", region: "Americas" },
  { name: "Argentina", code: "AR", region: "Americas" },
  { name: "Chile", code: "CL", region: "Americas" },
  { name: "Colombia", code: "CO", region: "Americas" },
  { name: "Peru", code: "PE", region: "Americas" },
  { name: "Ecuador", code: "EC", region: "Americas" },
  { name: "Venezuela", code: "VE", region: "Americas" },
  { name: "Costa Rica", code: "CR", region: "Americas" },
  { name: "Panama", code: "PA", region: "Americas" },
  { name: "Guatemala", code: "GT", region: "Americas" },
  { name: "El Salvador", code: "SV", region: "Americas" },
  { name: "Honduras", code: "HN", region: "Americas" },
  { name: "Nicaragua", code: "NI", region: "Americas" },
  { name: "Uruguay", code: "UY", region: "Americas" },
  { name: "Paraguay", code: "PY", region: "Americas" },

  // Middle East & Africa
  { name: "United Arab Emirates", code: "AE", region: "Middle East & Africa" },
  { name: "Saudi Arabia", code: "SA", region: "Middle East & Africa" },
  { name: "Qatar", code: "QA", region: "Middle East & Africa" },
  { name: "Kuwait", code: "KW", region: "Middle East & Africa" },
  { name: "Bahrain", code: "BH", region: "Middle East & Africa" },
  { name: "Oman", code: "OM", region: "Middle East & Africa" },
  { name: "Egypt", code: "EG", region: "Middle East & Africa" },
  { name: "Nigeria", code: "NG", region: "Middle East & Africa" },
  { name: "Kenya", code: "KE", region: "Middle East & Africa" },
  { name: "South Africa", code: "ZA", region: "Middle East & Africa" },
  { name: "Ghana", code: "GH", region: "Middle East & Africa" },
  { name: "Morocco", code: "MA", region: "Middle East & Africa" },
  { name: "Tunisia", code: "TN", region: "Middle East & Africa" },
  { name: "Jordan", code: "JO", region: "Middle East & Africa" },
  { name: "Lebanon", code: "LB", region: "Middle East & Africa" },
  { name: "Israel", code: "IL", region: "Middle East & Africa" },
  { name: "Turkey", code: "TR", region: "Middle East & Africa" },
  { name: "Ethiopia", code: "ET", region: "Middle East & Africa" },
];

const features = [
  {
    icon: MapPin,
    title: "Global Coverage",
    description: "Send money to 200+ countries and territories worldwide"
  },
  {
    icon: Clock,
    title: "Fast Transfers",
    description: "Most transfers arrive within minutes to hours"
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Bank-grade security for all your international transfers"
  }
];

export default function CountriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");

  const regions = ["All", "Europe", "Asia Pacific", "Americas", "Middle East & Africa"];

  const filteredCountries = countryData.filter(country => {
    const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === "All" || country.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const getFlagComponent = (code: string) => {
    const FlagComponent = (Flags as any)[code];
    return FlagComponent ? <FlagComponent className="w-full h-full" /> : null;
  };

  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section with Dotted Map */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-32">
        <div className="absolute inset-0 opacity-20">
          <DottedMap />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-12">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span>Coverage</span>
              <span>/</span>
              <span className="text-white font-medium">Countries</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Send Money to
              <br />
              <span className="text-white/90">200+ Countries</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-12 max-w-3xl mx-auto">
              Access our extensive global network covering every major destination worldwide. Fast, secure transfers to the countries that matter most to you.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-8 max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20">
                <div className="text-xl md:text-4xl font-black mb-1 md:mb-2">200+</div>
                <div className="text-xs md:text-sm text-white/80">Countries</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20">
                <div className="text-xl md:text-4xl font-black mb-1 md:mb-2">120+</div>
                <div className="text-xs md:text-sm text-white/80">Currencies</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20">
                <div className="text-xl md:text-4xl font-black mb-1 md:mb-2">24/7</div>
                <div className="text-xs md:text-sm text-white/80">Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Features Strip */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Countries List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Supported Countries
              </h2>
              <p className="text-xl text-gray-600">
                Browse our global network of supported destinations
              </p>
            </div>

            {/* Search and Filter */}
            <div className="mb-12 space-y-6">
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for a country..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#AE0059] focus:border-transparent text-lg text-gray-900 placeholder-gray-400 bg-white"
                />
              </div>

              {/* Region Filter */}
              <div className="flex flex-wrap justify-center gap-3">
                {regions.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                      selectedRegion === region
                        ? 'bg-gradient-to-br from-[#AE0059] to-[#D84B7F] text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            {/* Countries Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredCountries.map((country, index) => (
                <div
                  key={index}
                  className="group bg-white border border-gray-200 rounded-xl p-4 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-12 rounded overflow-hidden shadow-md flex-shrink-0">
                      {getFlagComponent(country.code)}
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-sm text-gray-900 leading-tight">
                        {country.name}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredCountries.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No countries found matching your search.</p>
              </div>
            )}

            <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-xl">
              <p className="text-gray-600 text-center">
                <strong className="text-gray-900">Note:</strong> This is a partial list of supported countries. We cover many more destinations worldwide.{" "}
                <Link href="/business/contact-sales" className="text-[#AE0059] hover:text-[#D84B7F] font-semibold hover:underline transition-colors">
                  Contact us
                </Link>{" "}
                to check if we support your specific destination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <DottedMap />
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to send money worldwide?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Join millions of customers who trust us with their international transfers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/individuals/sign-up">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/individuals/rate-calculator">
                  Calculate Rates
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
