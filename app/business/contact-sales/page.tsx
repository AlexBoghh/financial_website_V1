import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import ContactSalesHero from "@/components/business/contact-sales/hero";
import ContactForm from "@/components/business/contact-sales/contact-form";
import ContactMethods from "@/components/business/contact-sales/contact-methods";
import ContactFAQ from "@/components/business/contact-sales/faq";

export const metadata: Metadata = {
  title: "Contact Sales | Get Expert Help | GlobalPay Business",
  description: "Contact our business sales team for personalized support. Get custom quotes, expert consultation, and 24-hour response times. Free consultation available.",
  keywords: "contact sales, business support, get quote, expert consultation, sales team",
};

export default function ContactSalesPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <ContactSalesHero />
      <ContactForm />
      <ContactMethods />
      <ContactFAQ />
      <Footer />
    </main>
  );
}
