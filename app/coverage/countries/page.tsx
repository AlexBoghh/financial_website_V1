import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Countries We Cover - Send Money to 200+ Countries | USI FX",
  description: "Send money to over 200 countries worldwide with USI FX. Fast, secure, and reliable international money transfers to destinations across the globe.",
  keywords: "international money transfer countries, global money transfer, send money worldwide, countries coverage, international payments",
};

const regions = [
  {
    name: "Europe",
    countries: ["United Kingdom", "Germany", "France", "Spain", "Italy", "Netherlands", "Belgium", "Switzerland", "Austria", "Portugal", "Ireland", "Sweden", "Norway", "Denmark", "Finland", "Poland", "Czech Republic", "Greece"]
  },
  {
    name: "Asia Pacific",
    countries: ["India", "China", "Japan", "Singapore", "Hong Kong", "Philippines", "Vietnam", "Thailand", "Indonesia", "Malaysia", "South Korea", "Australia", "New Zealand", "Pakistan", "Bangladesh", "Sri Lanka", "Nepal", "Taiwan"]
  },
  {
    name: "Americas",
    countries: ["United States", "Canada", "Mexico", "Brazil", "Argentina", "Chile", "Colombia", "Peru", "Ecuador", "Venezuela", "Costa Rica", "Panama", "Guatemala", "El Salvador", "Honduras", "Nicaragua", "Uruguay", "Paraguay"]
  },
  {
    name: "Middle East & Africa",
    countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman", "Egypt", "Nigeria", "Kenya", "South Africa", "Ghana", "Morocco", "Tunisia", "Jordan", "Lebanon", "Israel", "Turkey", "Ethiopia"]
  }
];

export default function CountriesPage() {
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
              <span className="text-white/90">Countries</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
              Send Money to<br />200+ Countries
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
              Access our extensive global network covering every major destination worldwide. Fast, secure transfers to the countries that matter most to you.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-8 mb-8">
              <div>
                <div className="text-3xl font-bold mb-1">200+</div>
                <div className="text-sm text-white/60">Countries</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold mb-1">120+</div>
                <div className="text-sm text-white/60">Currencies</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold mb-1">10M+</div>
                <div className="text-sm text-white/60">Transfers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countries by Region */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {regions.map((region, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3 mb-6">
                    <Globe className="w-6 h-6 text-[#2d5f3f]" />
                    <h2 className="text-2xl font-bold text-gray-900">{region.name}</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {region.countries.map((country, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle className="w-4 h-4 text-[#2d5f3f] flex-shrink-0" />
                        <span className="text-sm">{country}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-blue-50 border border-blue-100 rounded-xl">
              <p className="text-gray-700 text-center">
                <strong>Note:</strong> This is a partial list of supported countries. We cover many more destinations worldwide.
                <Link href="/business/contact-sales" className="text-[#2d5f3f] hover:underline ml-1">
                  Contact us
                </Link> to check if we support your specific destination.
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
              Ready to send money worldwide?
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-2xl mx-auto">
              Join millions of customers who trust us with their international transfers.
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
