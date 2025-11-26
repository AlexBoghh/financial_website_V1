import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, DollarSign, TrendingUp, Globe as GlobeIcon, Shield } from "lucide-react";
import { DottedMap } from "@/components/ui/dotted-map";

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

const features = [
  {
    icon: TrendingUp,
    title: "Live Exchange Rates",
    description: "Real-time mid-market rates updated every few seconds"
  },
  {
    icon: Shield,
    title: "Transparent Pricing",
    description: "No hidden fees or markups - see exactly what you pay"
  },
  {
    icon: GlobeIcon,
    title: "Global Coverage",
    description: "Send money in the exact currency your recipient needs"
  }
];

export default function CurrenciesPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section with Dotted Map */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-32">
        {/* Dotted Map Background */}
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
              <span className="text-white font-medium">Currencies</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              120+ Currencies
              <br />
              <span className="text-white/90">Worldwide</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-12 max-w-3xl mx-auto">
              Send money in the currency your recipient needs. Competitive exchange rates for all major and exotic currencies worldwide.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-8 max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20">
                <div className="text-xl md:text-4xl font-black mb-1 md:mb-2">120+</div>
                <div className="text-xs md:text-sm text-white/80">Currencies</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20">
                <div className="text-xl md:text-4xl font-black mb-1 md:mb-2">Live</div>
                <div className="text-xs md:text-sm text-white/80">Rates</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20">
                <div className="text-xl md:text-4xl font-black mb-1 md:mb-2">0%</div>
                <div className="text-xs md:text-sm text-white/80">Hidden Fees</div>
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

      {/* Popular Currencies - FIXED VISIBILITY */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Most Popular Currencies
              </h2>
              <p className="text-xl text-gray-600">
                The most frequently exchanged currencies on our platform
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularCurrencies.map((currency, index) => (
                <div
                  key={index}
                  className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xl font-bold text-gray-900 group-hover:bg-gradient-to-br group-hover:from-[#AE0059] group-hover:to-[#D84B7F] group-hover:text-white transition-all">
                      {currency.symbol}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-lg text-gray-900">{currency.code}</div>
                      <div className="text-sm text-gray-500">{currency.name}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Currencies by Region */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                All Supported Currencies
              </h2>
              <p className="text-xl text-gray-600">
                Organized by region for easy browsing
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {currencyRegions.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.region}</h3>
                  <div className="flex flex-wrap gap-2">
                    {item.currencies.map((code, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-gray-100 rounded-md text-sm font-medium text-gray-700 hover:bg-[#AE0059] hover:text-white transition-all duration-200"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-xl">
              <p className="text-gray-600 text-center">
                <strong className="text-gray-900">Note:</strong> This is a partial list of supported currencies. We support many more currencies worldwide.{" "}
                <Link href="/individuals/rate-calculator" className="text-[#AE0059] hover:text-[#D84B7F] font-semibold hover:underline transition-colors">
                  Check our rate calculator
                </Link>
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
              Get the best exchange rates today
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Transparent pricing with live mid-market rates. No hidden fees, no surprises.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/individuals/rate-calculator">
                  Calculate Rates
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/individuals/sign-up">
                  Get Started Free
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
