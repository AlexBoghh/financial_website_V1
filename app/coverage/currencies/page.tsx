import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "120+ Currencies Supported - Global Currency Exchange | USI FX",
  description: "Exchange and send money in over 120 currencies worldwide. Competitive exchange rates and transparent pricing for all major and exotic currencies.",
  keywords: "currency exchange, international currencies, foreign exchange, FX rates, multi-currency transfer",
};

const popularCurrencies = [
  { code: "USD", name: "US Dollar", symbol: "$", region: "North America" },
  { code: "EUR", name: "Euro", symbol: "€", region: "Europe" },
  { code: "GBP", name: "British Pound", symbol: "£", region: "Europe" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", region: "Asia" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", region: "Oceania" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", region: "North America" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", region: "Europe" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", region: "Asia" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", region: "Asia" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", region: "Asia" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$", region: "Asia" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$", region: "Oceania" },
];

const currencyRegions = [
  {
    region: "Europe",
    currencies: ["EUR", "GBP", "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "RON", "BGN", "HRK"]
  },
  {
    region: "Asia Pacific",
    currencies: ["JPY", "CNY", "INR", "SGD", "HKD", "KRW", "THB", "MYR", "PHP", "IDR", "VND", "PKR"]
  },
  {
    region: "Americas",
    currencies: ["USD", "CAD", "MXN", "BRL", "ARS", "CLP", "COP", "PEN", "VES", "UYU", "PYG", "BOB"]
  },
  {
    region: "Middle East & Africa",
    currencies: ["AED", "SAR", "QAR", "KWD", "BHD", "OMR", "EGP", "ZAR", "NGN", "KES", "GHS", "MAD"]
  }
];

export default function CurrenciesPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] overflow-hidden py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/60 mb-12">
              <span>Coverage</span>
              <span>/</span>
              <span className="text-white/90">Currencies</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
              120+ Currencies<br />Supported
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
              Send money in the currency your recipient needs. Competitive exchange rates for all major and exotic currencies worldwide.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-8 mb-8">
              <div>
                <div className="text-3xl font-bold mb-1">120+</div>
                <div className="text-sm text-white/60">Currencies</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold mb-1">Live</div>
                <div className="text-sm text-white/60">Exchange Rates</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold mb-1">0%</div>
                <div className="text-sm text-white/60">Hidden Fees</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Currencies */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Most Popular Currencies
              </h2>
              <p className="text-xl text-gray-600">
                The most frequently exchanged currencies on our platform
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularCurrencies.map((currency, index) => (
                <div key={index} className="group bg-gray-50 rounded-xl p-6 hover:bg-[#2d5f3f] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl font-bold group-hover:bg-[#1a4d2e] group-hover:text-white transition-colors">
                        {currency.symbol}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 group-hover:text-white transition-colors">{currency.code}</div>
                        <div className="text-sm text-gray-600 group-hover:text-white/80 transition-colors">{currency.region}</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 group-hover:text-white/90 transition-colors">{currency.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Currencies by Region */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                All Supported Currencies
              </h2>
              <p className="text-xl text-gray-600">
                Organized by region for easy browsing
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {currencyRegions.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <DollarSign className="w-6 h-6 text-[#2d5f3f]" />
                    <h3 className="text-2xl font-bold text-gray-900">{item.region}</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {item.currencies.map((code, idx) => (
                      <span key={idx} className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-900">
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-blue-50 border border-blue-100 rounded-xl">
              <p className="text-gray-700 text-center">
                <strong>Note:</strong> This is a partial list of supported currencies. We support many more currencies worldwide.
                <Link href="/individuals/rate-calculator" className="text-[#2d5f3f] hover:underline ml-1">
                  Check our rate calculator
                </Link> to see if we support your currency pair.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get the best exchange rates today
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-2xl mx-auto">
              Transparent pricing with live mid-market rates. No hidden fees, no surprises.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#2d5f3f] hover:bg-gray-100">
                <Link href="/individuals/rate-calculator">
                  Calculate Rates
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d5f3f] hover:border-white transition-colors">
                <Link href="/individuals/sign-up">
                  Get Started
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
