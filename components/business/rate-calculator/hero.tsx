"use client";

import CalculatorWidget from "@/components/individuals/rate-calculator/calculator-widget";

export default function BusinessRateCalculatorHero() {
  return (
    <section className="relative bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] overflow-visible">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start pt-24 pb-12">

          {/* Left: Content */}
          <div className="text-white">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-white/60 mb-12">
              <span>Business</span>
              <span>/</span>
              <span className="text-white/90">Rate Calculator</span>
            </div>

            {/* Main Content */}
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
              Calculate your
              <br />
              business transfer costs
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-lg">
              Live exchange rates with volume-based pricing. Calculate costs for bulk payments, international payroll, and supplier transfers—transparent fees, no hidden charges.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 mb-8">
              <div>
                <div className="text-3xl font-bold mb-1">$50B+</div>
                <div className="text-sm text-white/60">Business Volume</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div>
                  <div className="text-3xl font-bold mb-1">50K+</div>
                  <div className="text-sm text-white/60">Businesses</div>
                </div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold mb-1">200+</div>
                <div className="text-sm text-white/60">Countries</div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-white/90">FCA Regulated • Enterprise security</span>
            </div>
          </div>

          {/* Right: Calculator */}
          <div className="relative lg:-mb-32">
            <CalculatorWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
