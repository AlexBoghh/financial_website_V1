"use client";

import React from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import IndividualsHeroV3 from "@/components/individuals/individuals-hero-v3";
import ProductCards from "@/components/individuals/product-cards";
import StackedSections from "@/components/individuals/stacked-sections";
import WhyUSI from "@/components/individuals/why-usi";
import ImageTextSection from "@/components/individuals/image-text-section";
import CurrencyConverterSection from "@/components/individuals/currency-converter-section";
import ImageTextSection2 from "@/components/individuals/image-text-section-2";
import ScrollTextSection from "@/components/individuals/scroll-text-section";
import CTAStackSection from "@/components/individuals/cta-stack-section";
import DownloadApp from "@/components/individuals/download-app";

export default function IndividualsPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <IndividualsHeroV3 />
      <ProductCards />
      <StackedSections />
      <WhyUSI />
      <ScrollTextSection />
      <CTAStackSection />
      <DownloadApp />
      <Footer />
    </main>
  );
}
