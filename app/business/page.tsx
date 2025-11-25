"use client";

import React, { Suspense, lazy } from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import BusinessHeroV4 from "@/components/business/business-hero-v4";
import BusinessStackedSections from "@/components/business/stacked-sections";
import SolutionsGrid from "@/components/business/solutions-grid";
import BusinessCTA from "@/components/business/business-cta";

// Lazy load heavy scroll animation components
const BusinessScrollTextSection = lazy(() => import("@/components/business/scroll-text-section"));
const BusinessCTAStackSection = lazy(() => import("@/components/business/cta-stack-section"));

// Loading placeholder component
const SectionLoader = () => (
  <div className="w-full h-96 flex items-center justify-center bg-gray-50">
    <div className="w-16 h-16 border-4 border-[#1a4d2e] border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function BusinessPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <BusinessHeroV4 />
      <BusinessStackedSections />
      <SolutionsGrid />

      {/* Lazy loaded scroll-heavy sections */}
      <Suspense fallback={<SectionLoader />}>
        <BusinessScrollTextSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <BusinessCTAStackSection />
      </Suspense>

      <BusinessCTA />
      <Footer />
    </main>
  );
}
