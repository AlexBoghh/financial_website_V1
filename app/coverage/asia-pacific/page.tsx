import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Clock, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "Asia Pacific Coverage - Send Money to APAC Countries | USI FX",
  description: "Send money to Asia Pacific countries with fast delivery. Support for INR, CNY, JPY, and all major Asian currencies.",
  keywords: "send money to Asia, Asian money transfer, APAC remittance, India transfer, China transfer",
};

const countries = [
  "India", "China", "Japan", "Singapore", "Hong Kong", "Philippines",
  "Vietnam", "Thailand", "Indonesia", "Malaysia", "South Korea", "Australia",
  "New Zealand", "Pakistan", "Bangladesh", "Sri Lanka", "Nepal", "Taiwan",
  "Myanmar", "Cambodia", "Laos", "Brunei", "Fiji", "Papua New Guinea"
];

const currencies = ["INR", "CNY", "JPY", "SGD", "HKD", "PHP", "VND", "THB", "MYR", "KRW", "AUD", "NZD"];

export default function AsiaPacificPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] overflow-hidden py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="flex items-center justify-center gap-2 text-sm text-white/60 mb-12">
              <span>Coverage</span>
              <span>/</span>
              <span className="text-white/90">Asia Pacific</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
              Asia Pacific Coverage
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
              Send money to Asia Pacific with competitive rates for INR, CNY, JPY, and all major Asian currencies.
            </p>

            <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-5 border border-white/20 text-center">
                <div className="text-xl md:text-3xl font-bold mb-1">40+</div>
                <div className="text-xs md:text-sm text-white/70">Countries</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-5 border border-white/20 text-center">
                <div className="text-xl md:text-3xl font-bold mb-1">25+</div>
                <div className="text-xs md:text-sm text-white/70">Currencies</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-5 border border-white/20 text-center">
                <div className="text-xl md:text-3xl font-bold mb-1">Fast</div>
                <div className="text-xs md:text-sm text-white/70">Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d5f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Transfers</h3>
                <p className="text-gray-600">Many destinations receive money within minutes</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d5f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Best Rates</h3>
                <p className="text-gray-600">Competitive exchange rates for Asian currencies</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d5f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Extensive Network</h3>
                <p className="text-gray-600">Coverage across East Asia, South Asia, and Oceania</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countries & Currencies */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Supported Countries</h2>
                <div className="grid grid-cols-2 gap-3">
                  {countries.map((country, idx) => (
                    <div key={idx} className="text-gray-700 text-sm">• {country}</div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Supported Currencies</h2>
                <div className="flex flex-wrap gap-3">
                  {currencies.map((currency, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-gray-900 shadow-sm">
                      {currency}
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 mt-6">And many more Asian currencies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Start sending to Asia Pacific today
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Fast, secure transfers with competitive rates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#2d5f3f] hover:bg-gray-100">
                <Link href="/individuals/sign-up">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d5f3f] hover:border-white transition-colors">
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
