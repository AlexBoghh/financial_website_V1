import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import RateCalculatorHero from "@/components/individuals/rate-calculator/hero";
import DeliveryOptions from "@/components/individuals/rate-calculator/delivery-options";
import HowItWorks from "@/components/individuals/rate-calculator/how-it-works";
import TrustSection from "@/components/individuals/rate-calculator/trust-section";
import FAQ from "@/components/individuals/rate-calculator/faq";
import RateCalculatorCTA from "@/components/individuals/rate-calculator/cta";

export const metadata: Metadata = {
  title: "Rate Calculator - Calculate International Transfer Costs | USI Money",
  description: "Calculate the cost of sending money internationally with our real-time rate calculator. Get live exchange rates, see all fees upfront, and compare delivery methods. No hidden charges.",
  keywords: "money transfer calculator, exchange rate calculator, international transfer costs, remittance calculator, currency converter, transfer fees",
};

export default function RateCalculatorPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <RateCalculatorHero />

      {/* Balancing Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Our Rate Calculator
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our calculator uses real-time mid-market rates with complete transparency on all fees.
              What you see is exactly what you'll pay—no hidden charges, no surprises.
            </p>
          </div>
        </div>
      </section>

      <DeliveryOptions />
      <HowItWorks />
      <TrustSection />
      <FAQ />
      <RateCalculatorCTA />
      <Footer />
    </main>
  );
}
