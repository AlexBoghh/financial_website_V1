"use client";

import CalculatorWidget from "./calculator-widget";

export default function RateCalculatorHero() {
  return (
    <section className="relative bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] overflow-visible">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start pt-24 pb-12">

          {/* Left: Content */}
          <div className="text-white">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-white/60 mb-12">
              <span>Individuals</span>
              <span>/</span>
              <span className="text-white/90">Rate Calculator</span>
            </div>

            {/* Main Content */}
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
              See the real cost
              <br />
              before you send
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-lg">
              Live exchange rates, transparent fees, and instant calculations. Know exactly what you'll pay and what your recipient gets—no surprises.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 mb-8">
              <div>
                <div className="text-3xl font-bold mb-1">$10B+</div>
                <div className="text-sm text-white/60">Transferred</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold mb-1">5M+</div>
                <div className="text-sm text-white/60">Customers</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold mb-1">150+</div>
                <div className="text-sm text-white/60">Countries</div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-white/90">FCA Regulated • Bank-level security</span>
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
