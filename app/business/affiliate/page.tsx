import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import BusinessAffiliateHero from "@/components/business/business-affiliate/hero";
import BusinessAffiliateBenefits from "@/components/business/business-affiliate/benefits";
import PartnershipTiers from "@/components/business/business-affiliate/partnership-tiers";
import PartnerResources from "@/components/business/business-affiliate/resources";
import BusinessAffiliateCTA from "@/components/business/business-affiliate/cta";

export const metadata: Metadata = {
  title: "Business Affiliate Program | Earn Up to 20% Revenue Share | GlobalPay",
  description: "Partner with GlobalPay and earn up to 20% revenue share. Dedicated support, API integration, co-branded materials, and exclusive benefits for business partners.",
  keywords: "business partnership, B2B affiliate, revenue share, reseller program, white label, API integration",
};

export default function BusinessAffiliatePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <BusinessAffiliateHero />
      <BusinessAffiliateBenefits />
      <PartnershipTiers />
      <PartnerResources />
      <BusinessAffiliateCTA />
      <Footer />
    </main>
  );
}
