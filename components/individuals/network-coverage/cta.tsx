"use client";

import { ArrowRight, Shield, Globe, Clock } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Send Money Worldwide?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join millions who trust our global network for fast, secure international transfers.
          </p>

          {/* Quick Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="flex flex-col items-center gap-2 text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div className="font-semibold">Bank-level Security</div>
            </div>
            <div className="flex flex-col items-center gap-2 text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <div className="font-semibold">120+ Countries</div>
            </div>
            <div className="flex flex-col items-center gap-2 text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div className="font-semibold">Fast Transfers</div>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#AE0059] rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all">
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
