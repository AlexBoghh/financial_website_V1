"use client";

import React from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import BusinessHeroV3 from "@/components/business/business-hero-v3";
import TrustedByLogos from "@/components/gsap-new/trusted-by-logos";
import FeatureSections from "@/components/business/feature-sections";
import SolutionsGrid from "@/components/business/solutions-grid";
import CountryFlags from "@/components/business/country-flags";
import BusinessCTA from "@/components/business/business-cta";

export default function BusinessPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <BusinessHeroV3 />
      <TrustedByLogos />
      <FeatureSections />
      <SolutionsGrid />
      <CountryFlags />
      <BusinessCTA />
      <Footer />
    </main>
  );
}
