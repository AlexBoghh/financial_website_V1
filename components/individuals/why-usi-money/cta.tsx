"use client";

import { ArrowRight, Smartphone, Check } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Join thousands of satisfied customers who trust USI Money for their international transfers.
          </p>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="flex items-center justify-center gap-3 text-white">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <span className="font-semibold">Register in 5 minutes</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <span className="font-semibold">Zero setup fees</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <span className="font-semibold">Start sending instantly</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0">
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#AE0059] rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all whitespace-nowrap">
              Create Free Account
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-xl border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/30 transition-all whitespace-nowrap">
              <Smartphone className="w-5 h-5" />
              Download App
            </button>
          </div>

          {/* Trust Badge */}
          <p className="text-white/80 text-sm mt-8">
            FCA Regulated • PSD2 & GDPR Compliant • Bank-Level Security
          </p>
        </div>
      </div>
    </section>
  );
}
