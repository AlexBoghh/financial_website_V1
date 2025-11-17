"use client";

import React from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import NetworkHero from "@/components/individuals/network-coverage/hero";
import CoverageGrid from "@/components/individuals/network-coverage/coverage-grid";
import CTA from "@/components/individuals/network-coverage/cta";

export default function NetworkCoveragePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <NetworkHero />
      <CoverageGrid />
      <CTA />
      <Footer />
    </main>
  );
}
