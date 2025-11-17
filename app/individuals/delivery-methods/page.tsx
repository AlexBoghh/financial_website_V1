"use client";

import React from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import DeliveryHero from "@/components/individuals/delivery-methods/hero";
import MethodsOverview from "@/components/individuals/delivery-methods/methods-overview";
import HowItWorks from "@/components/individuals/delivery-methods/how-it-works";
import GlobalCoverage from "@/components/individuals/delivery-methods/global-coverage";
import FAQ from "@/components/individuals/delivery-methods/faq";
import CTA from "@/components/individuals/delivery-methods/cta";

export default function DeliveryMethodsPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <DeliveryHero />
      <MethodsOverview />
      <HowItWorks />
      <GlobalCoverage />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
