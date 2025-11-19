import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import NetworkCoverageHero from "@/components/business/network-coverage/hero";
import CoverageStats from "@/components/business/network-coverage/coverage-stats";
import CoverageExplorer from "@/components/business/network-coverage/coverage-explorer";
import ProhibitedCountries from "@/components/business/network-coverage/prohibited-countries";
import NetworkCoverageCTA from "@/components/business/network-coverage/cta";

export const metadata: Metadata = {
  title: "Global Network Coverage | 120+ Countries | GlobalPay Business",
  description: "Send money to 120+ countries in 120+ currencies. Explore our extensive global network coverage for personal transfers and business payments worldwide.",
  keywords: "global money transfer, international payments, network coverage, countries, currencies, business payments",
};

export default function NetworkCoveragePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <NetworkCoverageHero />
      <CoverageStats />
      <CoverageExplorer />
      <ProhibitedCountries />
      <NetworkCoverageCTA />
      <Footer />
    </main>
  );
}
