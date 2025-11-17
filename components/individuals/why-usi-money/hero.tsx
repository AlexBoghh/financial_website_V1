"use client";

import { Award } from "lucide-react";

export default function WhyHero() {
  return (
    <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6">
            <span>Individuals</span>
            <span>/</span>
            <span className="text-white font-medium">Why USI Money?</span>
          </div>

          {/* Main Content */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose USI Money?
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              Transparent pricing, bank-level security, and lightning-fast transfers to 120+ countries. Experience the future of international money transfers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
