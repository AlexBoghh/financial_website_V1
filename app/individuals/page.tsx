"use client";

import React, { Suspense, lazy } from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import IndividualsHeroV3 from "@/components/individuals/individuals-hero-v3";
import ProductCards from "@/components/individuals/product-cards";
import StackedSections from "@/components/individuals/stacked-sections";
import WhyUSI from "@/components/individuals/why-usi";

// Lazy load heavy scroll animation components
const ScrollTextSection = lazy(() => import("@/components/individuals/scroll-text-section"));
const CTAStackSection = lazy(() => import("@/components/individuals/cta-stack-section"));
const DownloadApp = lazy(() => import("@/components/individuals/download-app"));

// Loading placeholder component
const SectionLoader = () => (
  <div className="w-full h-96 flex items-center justify-center bg-gray-50">
    <div className="w-16 h-16 border-4 border-[#AE0059] border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function IndividualsPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <IndividualsHeroV3 />
      <ProductCards />
      <StackedSections />
      <WhyUSI />

      {/* Lazy loaded scroll-heavy sections */}
      <Suspense fallback={<SectionLoader />}>
        <ScrollTextSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <CTAStackSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <DownloadApp />
      </Suspense>

      <Footer />
    </main>
  );
}
