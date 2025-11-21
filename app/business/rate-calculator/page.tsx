import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import BusinessRateCalculatorHero from "@/components/business/rate-calculator/hero";
import BusinessRateCalculatorCTA from "@/components/business/rate-calculator/cta";

export const metadata: Metadata = {
  title: "Business Rate Calculator - Calculate Bulk Transfer Costs | USI FX",
  description: "Calculate the cost of bulk international payments and payroll transfers. Get live exchange rates for businesses, see all fees upfront, and compare delivery methods for corporate transfers.",
  keywords: "business money transfer calculator, bulk payment calculator, international payroll costs, business remittance calculator, corporate transfer fees, B2B payment calculator",
};

export default function BusinessRateCalculatorPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <BusinessRateCalculatorHero />

      {/* Balancing Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Enterprise-Grade Rate Calculator
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our business calculator provides real-time mid-market rates with volume-based pricing.
              Calculate costs for bulk payments, international payroll, and supplier transfers with complete transparency.
            </p>
          </div>
        </div>
      </section>

      <BusinessRateCalculatorCTA />
      <Footer />
    </main>
  );
}
