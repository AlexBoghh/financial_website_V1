"use client";

import React from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import AffiliateHero from "@/components/individuals/affiliate/hero";
import Benefits from "@/components/individuals/affiliate/benefits";
import HowItWorks from "@/components/individuals/affiliate/how-it-works";
import CommissionStructure from "@/components/individuals/affiliate/commission-structure";
import ApplicationForm from "@/components/individuals/affiliate/application-form";
import FAQ from "@/components/individuals/affiliate/faq";

export default function AffiliatePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <AffiliateHero />
      <Benefits />
      <CommissionStructure />
      <HowItWorks />
      <ApplicationForm />
      <FAQ />
      <Footer />
    </main>
  );
}
