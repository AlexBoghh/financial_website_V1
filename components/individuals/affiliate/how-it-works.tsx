"use client";

import { UserPlus, Copy, Send, Gift, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    number: "01",
    title: "Sign Up & Get Your Code",
    description: "Register for free and receive your unique referral code instantly in your dashboard."
  },
  {
    icon: Copy,
    number: "02",
    title: "Share Your Code",
    description: "Share your referral code with friends and family via WhatsApp, email, social media, or any channel."
  },
  {
    icon: Send,
    number: "03",
    title: "They Sign Up & Transfer",
    description: "Your referrals register using your code and make their first transfer of £10 or more."
  },
  {
    icon: Gift,
    number: "04",
    title: "You Earn Credits",
    description: "Receive £10 in credit automatically when each referral completes their qualifying transfer."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600">
            Start earning in 4 simple steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {steps.map((step, index) => {
            return (
              <div key={index} className="group relative h-full">
                <div className="rounded-2xl border-2 border-gray-200 bg-white p-8 transition-all hover:shadow-xl hover:border-[#AE0059]/50 h-full flex flex-col">
                  <div className="mb-6">
                    <span className="text-6xl font-bold text-gray-900/10">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 lg:block">
                    <div className="flex size-8 items-center justify-center rounded-full border-2 border-gray-200 bg-white">
                      <ArrowRight className="size-4 text-gray-400" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            Ready to start earning?{" "}
            <a href="/coming-soon" className="text-[#AE0059] hover:underline font-semibold">
              Create your free account
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
