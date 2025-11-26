"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative min-h-screen bg-white flex flex-col">
      <HeaderLight />

      {/* Main Content */}
      <section className="flex-1 flex items-center justify-center py-20 px-6">
        <div className="max-w-lg mx-auto text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <span className="text-[150px] md:text-[200px] font-black leading-none bg-gradient-to-br from-[#AE0059] to-[#D84B7F] bg-clip-text text-transparent">
              404
            </span>
          </div>

          {/* Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#AE0059] to-[#D84B7F] hover:from-[#8A0047] hover:to-[#C43D6F] text-white font-semibold px-6"
            >
              <Link href="/">
                <Home className="mr-2 w-5 h-5" />
                Go Home
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-gray-300 text-gray-900 hover:border-[#AE0059] hover:text-[#AE0059] font-semibold px-6"
            >
              <Link href="/contact/contact-us">
                Contact Support
              </Link>
            </Button>
          </div>

          {/* Quick Links */}
          <div className="mt-16 pt-10 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-6">Popular destinations</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/individuals"
                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
              >
                Send Money
              </Link>
              <Link
                href="/business"
                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
              >
                Business
              </Link>
              <Link
                href="/developers"
                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
              >
                Developers
              </Link>
              <Link
                href="/pricing"
                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
              >
                Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
