import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Clock, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "Americas Coverage - Send Money to North & South America | USI FX",
  description: "Send money to the Americas with fast delivery. Support for USD, CAD, MXN, BRL, and all major American currencies.",
  keywords: "send money to Americas, North America transfer, South America transfer, USD transfer, Latin America remittance",
};

const countries = [
  "United States", "Canada", "Mexico", "Brazil", "Argentina", "Chile",
  "Colombia", "Peru", "Venezuela", "Ecuador", "Guatemala", "Cuba",
  "Bolivia", "Haiti", "Dominican Republic", "Honduras", "Paraguay", "Nicaragua",
  "El Salvador", "Costa Rica", "Panama", "Uruguay", "Jamaica", "Trinidad and Tobago"
];

const currencies = ["USD", "CAD", "MXN", "BRL", "ARS", "CLP", "COP", "PEN", "UYU", "CRC", "GTQ"];

export default function AmericasPage() {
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
              <span className="text-white/90">Americas</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
              Americas Coverage
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
              Send money across North and South America. Support for USD, CAD, MXN, BRL, and all major American currencies.
            </p>

            <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-5 border border-white/20 text-center">
                <div className="text-xl md:text-3xl font-bold mb-1">35+</div>
                <div className="text-xs md:text-sm text-white/70">Countries</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-5 border border-white/20 text-center">
                <div className="text-xl md:text-3xl font-bold mb-1">20+</div>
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
                <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
                <p className="text-gray-600">Same-day delivery to most American countries</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d5f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Competitive Rates</h3>
                <p className="text-gray-600">Great rates for USD, CAD, and Latin American currencies</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#2d5f3f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Full Coverage</h3>
                <p className="text-gray-600">North, Central, and South America covered</p>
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
                <p className="text-gray-600 mt-6">And many more American currencies</p>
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
              Start sending across the Americas today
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
