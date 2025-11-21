import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import BusinessRemittanceHero from "@/components/business/remittance/hero";
import BusinessRemittanceFeatures from "@/components/business/remittance/features";
import DashboardPreview from "@/components/business/remittance/dashboard-preview";
import UseCases from "@/components/business/remittance/use-cases";
import MobileAccess from "@/components/business/remittance/mobile-access";
import PaymentMethods from "@/components/business/remittance/payment-methods";
import Integration from "@/components/business/remittance/integration";
import Compliance from "@/components/business/remittance/compliance";
import BusinessRemittanceCTA from "@/components/business/remittance/cta";

export const metadata: Metadata = {
  title: "Business Remittance Solutions - Global Payment Services | USI FX",
  description: "Enterprise remittance solutions for businesses. Send bulk payments, manage payroll, pay suppliers globally with competitive FX rates and robust API integration.",
  keywords: "business remittance, bulk payments, international payroll, supplier payments, B2B transfers, corporate remittance, API payments",
};

export default function BusinessRemittancePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <BusinessRemittanceHero />
      <BusinessRemittanceFeatures />
      <DashboardPreview />
      <UseCases />
      <MobileAccess />
      <PaymentMethods />
      <Integration />
      <Compliance />
      <BusinessRemittanceCTA />
      <Footer />
    </main>
  );
}
