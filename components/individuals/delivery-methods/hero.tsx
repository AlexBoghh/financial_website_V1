"use client";

import { ArrowRight } from "lucide-react";

export default function DeliveryHero() {
  return (
    <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6">
            <span>Individuals</span>
            <span>/</span>
            <span className="text-white font-medium">Delivery Methods</span>
          </div>

          {/* Main Content */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Delivery Method
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              Bank transfer, cash pickup, or mobile wallet. Send money the way that works best for your recipient in 120+ countries.
            </p>
          </div>

          {/* CTA */}
          <div className="pt-6">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#AE0059] rounded-xl font-semibold hover:shadow-xl transition-shadow">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
