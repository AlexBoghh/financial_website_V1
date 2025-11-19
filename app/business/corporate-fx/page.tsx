"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import CorporateFXHero from "@/components/business/corporate-fx/hero";
import CorporateFXBenefits from "@/components/business/corporate-fx/benefits";
import CorporateFXFeatures from "@/components/business/corporate-fx/features";
import HowItWorks from "@/components/business/corporate-fx/how-it-works";
import CurrencyCoverage from "@/components/business/corporate-fx/currency-coverage";
import TrustSection from "@/components/business/corporate-fx/trust-section";
import FAQ from "@/components/business/corporate-fx/faq";
import CorporateFXCTA from "@/components/business/corporate-fx/cta";

export default function CorporateFXPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <CorporateFXHero />
      <CorporateFXBenefits />
      <CorporateFXFeatures />
      <HowItWorks />
      <CurrencyCoverage />
      <TrustSection />
      <FAQ />
      <CorporateFXCTA />
      <Footer />
    </main>
  );
}
