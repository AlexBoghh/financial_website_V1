"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone } from "lucide-react";
import Link from "next/link";

export default function RemittanceCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Send Money Globally?
          </h2>

          <p className="text-xl md:text-2xl text-white/90 mb-12">
            Join thousands of customers who trust USI Money for fast, secure, and affordable international transfers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-white text-[#AE0059] hover:bg-gray-50 px-8 py-6 text-lg font-semibold group"
              asChild
            >
              <Link href="/coming-soon">
                Create Free Account
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold"
              asChild
            >
              <Link href="/coming-soon">
                <Smartphone className="mr-2 h-5 w-5" />
                Download App
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">65+</div>
              <div className="text-white/80">Countries Covered</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">£500M+</div>
              <div className="text-white/80">Sent Globally</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">50K+</div>
              <div className="text-white/80">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
