"use client";

import React from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import RemittanceHero from "@/components/individuals/remittance/hero-section";
import RemittanceFeatures from "@/components/individuals/remittance/features-section";
import ImageContentSection from "@/components/individuals/remittance/image-content-section";
import DeliveryMethods from "@/components/individuals/remittance/delivery-methods";
import ProcessFlow from "@/components/individuals/remittance/process-flow";
import TrustCompliance from "@/components/individuals/remittance/trust-compliance";
import RemittanceCTA from "@/components/individuals/remittance/cta-section";

export default function RemittancePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <RemittanceHero />
      <RemittanceFeatures />
      <ImageContentSection />
      <DeliveryMethods />
      <ProcessFlow />
      <TrustCompliance />
      <RemittanceCTA />
      <Footer />
    </main>
  );
}
