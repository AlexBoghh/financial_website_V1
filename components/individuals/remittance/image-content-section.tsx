"use client";

import { CheckCircle2 } from "lucide-react";
import { Iphone } from "@/components/ui/iphone";
import AnimatedTransactions from "./animated-transactions";

export default function ImageContentSection() {
  const benefits = [
    "Track your transfers in real-time with notifications",
    "Lock in exchange rates for up to 24 hours",
    "Send to bank accounts, mobile wallets, or cash pickup",
    "24/7 customer support in multiple languages"
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center max-w-6xl mx-auto">
          {/* Left - iPhone Mockup with Animated Content (order-2 on mobile) */}
          <div className="relative flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="w-[280px] md:w-[434px]">
              <Iphone>
                <AnimatedTransactions />
              </Iphone>
            </div>
          </div>

          {/* Right - Content (order-1 on mobile = appears first) */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Complete Control of Your Transfers
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Send money with confidence using our intuitive platform. Whether you're using our mobile app or website, you have full visibility and control over every transaction.
            </p>

            {/* Benefits List */}
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-8">
              <button className="px-6 py-3 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-xl font-semibold hover:shadow-lg transition-shadow">
                Download Mobile App
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
