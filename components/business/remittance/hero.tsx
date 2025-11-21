"use client";

import { ArrowRight, Building2, Globe, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BusinessRemittanceHero() {
  return (
    <section className="relative pt-24 pb-16 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6">
            <span>Business</span>
            <span>/</span>
            <span className="text-white font-medium">Remittance</span>
          </div>

          {/* Main Content */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Enterprise Remittance Solutions
            </h1>
            <p className="text-lg text-white/90 leading-relaxed max-w-2xl mx-auto">
              Send bulk payments, manage international payroll, and pay suppliers worldwide with competitive rates and enterprise-grade security.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-[#2d5f3f] hover:bg-gray-100"
            >
              <Link href="/business/contact-sales">
                Talk to Sales
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10"
            >
              <Link href="/business/rate-calculator">
                Calculate Rates
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
