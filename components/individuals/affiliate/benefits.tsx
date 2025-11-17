"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const benefits = [
  "Earn £10 in credit for every successful referral",
  "Unlimited earning potential with no caps",
  "Share easily via WhatsApp, email, or social media",
  "Credits added instantly after qualifying transfer",
  "Help friends save on international transfers",
  "Free to join with no quotas or targets"
];

export default function Benefits() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative h-[600px] lg:h-[700px] rounded-3xl overflow-hidden">
                <Image
                  src="/affiliate/benefits.png"
                  alt="Person using phone for affiliate program"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-[#AE0059]/20 to-[#FB9D0C]/20 rounded-3xl blur-3xl -z-10" />
            </div>

            {/* Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Join Our Affiliate Program?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Turn your network into income while helping friends and family save on international transfers.
              </p>

              {/* Benefits List */}
              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700 text-lg">{benefit}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button className="px-8 py-4 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all">
                Start Earning Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
