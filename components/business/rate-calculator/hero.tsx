"use client";

import CalculatorWidget from "@/components/individuals/rate-calculator/calculator-widget";

export default function BusinessRateCalculatorHero() {
  return (
    <section className="relative bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start pt-24 pb-12">

          {/* Left: Content */}
          <div className="text-white">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-white/60 mb-8 md:mb-12">
              <span>Business</span>
              <span>/</span>
              <span className="text-white/90">Rate Calculator</span>
            </div>

            {/* Main Content */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-[1.1] tracking-tight">
              Calculate your
              <br />
              business transfer costs
            </h1>
            <p className="text-base md:text-lg text-white/80 leading-relaxed mb-6 md:mb-10 max-w-lg">
              Live exchange rates with volume-based pricing. Calculate costs for bulk payments, international payroll, and supplier transfers—transparent fees, no hidden charges.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-8 mb-6 md:mb-8">
              <div>
                <div className="text-2xl md:text-3xl font-bold mb-1">$50B+</div>
                <div className="text-xs md:text-sm text-white/60">Business Volume</div>
              </div>
              <div className="w-px h-10 md:h-12 bg-white/20 hidden sm:block" />
              <div>
                <div className="text-2xl md:text-3xl font-bold mb-1">50K+</div>
                <div className="text-xs md:text-sm text-white/60">Businesses</div>
              </div>
              <div className="w-px h-10 md:h-12 bg-white/20 hidden sm:block" />
              <div>
                <div className="text-2xl md:text-3xl font-bold mb-1">200+</div>
                <div className="text-xs md:text-sm text-white/60">Countries</div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs md:text-sm text-white/90">FCA Regulated • Enterprise security</span>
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
