import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import BecomeAffiliateHero from "@/components/business/become-an-affiliate/hero";
import AffiliateBenefits from "@/components/business/become-an-affiliate/benefits";
import HowItWorks from "@/components/business/become-an-affiliate/how-it-works";
import CommissionStructure from "@/components/business/become-an-affiliate/commission-structure";
import AffiliateCTA from "@/components/business/become-an-affiliate/cta";

export const metadata: Metadata = {
  title: "Become an Affiliate | Earn Up to 15% Commission | GlobalPay Business",
  description: "Join our affiliate program and earn up to 15% commission. Free to join, monthly payouts, unlimited earning potential. Start referring businesses today.",
  keywords: "affiliate program, earn commissions, referral program, partnership, business affiliate",
};

export default function BecomeAffiliatePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <BecomeAffiliateHero />
      <AffiliateBenefits />
      <HowItWorks />
      <CommissionStructure />
      <AffiliateCTA />
      <Footer />
    </main>
  );
}
