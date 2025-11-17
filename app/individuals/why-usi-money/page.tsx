"use client";

import React from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import WhyHero from "@/components/individuals/why-usi-money/hero";
import Benefits from "@/components/individuals/why-usi-money/benefits";
import Comparison from "@/components/individuals/why-usi-money/comparison";
import Features from "@/components/individuals/why-usi-money/features";
import FAQ from "@/components/individuals/why-usi-money/faq";
import CTA from "@/components/individuals/why-usi-money/cta";

export default function WhyUSIMoneyPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <WhyHero />
      <Benefits />
      <Comparison />
      <Features />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
