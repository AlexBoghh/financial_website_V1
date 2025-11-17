"use client";

import { Globe } from "lucide-react";

export default function NetworkHero() {
  return (
    <section className="relative pt-32 pb-16 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6">
            <span>Individuals</span>
            <span>/</span>
            <span className="text-white font-medium">Network Coverage</span>
          </div>

          {/* Main Content */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Globe className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Global Network Coverage
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              Send money to 120+ countries and 120+ currencies with our extensive global network. Fast, secure, and reliable transfers worldwide.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">120+</div>
              <div className="text-sm text-white/80">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">120+</div>
              <div className="text-sm text-white/80">Currencies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-white/80">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
