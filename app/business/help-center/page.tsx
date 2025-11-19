import type { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import HelpCenterHero from "@/components/business/help-center/hero";
import HelpCategories from "@/components/business/help-center/categories";
import PopularArticles from "@/components/business/help-center/popular-articles";
import ContactSupport from "@/components/business/help-center/contact-support";

export const metadata: Metadata = {
  title: "Business Help Center - USI FX",
  description: "Find answers to your questions about business payments, international transfers, and platform features. Browse articles, guides, and contact our support team.",
};

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <HeaderLight />
      <main className="flex-grow">
        <HelpCenterHero />
        <HelpCategories />
        <PopularArticles />
        <ContactSupport />
      </main>
      <Footer />
    </div>
  );
}
