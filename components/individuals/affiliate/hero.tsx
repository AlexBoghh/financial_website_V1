"use client";

import { ArrowRight } from "lucide-react";

export default function AffiliateHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6">
            <span>Individuals</span>
            <span>/</span>
            <span className="text-white font-medium">Become an Affiliate</span>
          </div>

          {/* Main Content */}
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Earn While You Share
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-8">
              Join our affiliate program and earn £10 in credit for every friend or family member you refer who makes their first transfer of £10 or more.
            </p>

            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#AE0059] rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all">
              Become an Affiliate
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
    </section>
  );
}
