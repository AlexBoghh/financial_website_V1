import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import DownloadAppHero from "@/components/individuals/download-app/hero";
import AppFeatures from "@/components/individuals/download-app/features";
import AppPreview from "@/components/individuals/download-app/app-preview";
import DownloadOptions from "@/components/individuals/download-app/download-options";
import AppCTA from "@/components/individuals/download-app/cta";

export const metadata: Metadata = {
  title: "Download App | Send Money On The Go | USI Money",
  description: "Download the USI Money mobile app for iOS and Android. Send money internationally, track transfers, and manage your account 24/7 from anywhere.",
  keywords: "mobile app, money transfer app, international transfers, iOS app, Android app, remittance app",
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
