import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import DownloadAppHero from "@/components/business/download-app/hero";
import AppFeatures from "@/components/business/download-app/features";
import AppPreview from "@/components/business/download-app/app-preview";
import DownloadOptions from "@/components/business/download-app/download-options";
import AppCTA from "@/components/business/download-app/cta";

export const metadata: Metadata = {
  title: "Download App | Manage Payments On The Go | GlobalPay Business",
  description: "Download the USI FX mobile app for iOS and Android. Manage international payments, track transfers, and access your account 24/7 from anywhere.",
  keywords: "mobile app, payment app, international transfers, iOS app, Android app, money transfer app",
};

export default function DownloadAppPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />
      <DownloadAppHero />
      <AppFeatures />
      <AppPreview />
      <DownloadOptions />
      <AppCTA />
      <Footer />
    </main>
  );
}
