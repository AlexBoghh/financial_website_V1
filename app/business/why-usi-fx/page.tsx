import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import WhyUSIFXHero from "@/components/business/why-usi-fx/hero";
import KeyBenefits from "@/components/business/why-usi-fx/key-benefits";
import Comparison from "@/components/business/why-usi-fx/comparison";
import WhyUSIFXCTA from "@/components/business/why-usi-fx/cta";

export const metadata: Metadata = {
  title: "Why Choose USI FX? | Competitive Rates & Expert Service | GlobalPay Business",
  description: "Discover why 10,000+ businesses choose USI FX. Save up to 85% with competitive rates, dedicated support, and bank-grade security. No hidden fees.",
  keywords: "why choose usi fx, fx benefits, competitive exchange rates, business fx provider, international payments",
};

export default function WhyUSIFXPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <WhyUSIFXHero />
      <KeyBenefits />
      <Comparison />
      <WhyUSIFXCTA />
      <Footer />
    </main>
  );
}
