"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowRight, TrendingDown, Clock, Shield } from "lucide-react";

export default function IndividualsHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);

  const [sendAmount, setSendAmount] = useState(1000);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("GBP");

  const exchangeRate = 0.79;
  const receiveAmount = sendAmount * exchangeRate;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(contentRef.current?.children || [], {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      }).from(
        calculatorRef.current,
        {
          x: 80,
          opacity: 0,
          duration: 1,
        },
        "-=0.5"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const currencies = [
    { code: "USD", symbol: "$", flag: "🇺🇸" },
    { code: "GBP", symbol: "£", flag: "🇬🇧" },
    { code: "EUR", symbol: "€", flag: "🇪🇺" },
    { code: "CAD", symbol: "C$", flag: "🇨🇦" },
    { code: "AUD", symbol: "A$", flag: "🇦🇺" },
  ];

  const badges = [
    { icon: TrendingDown, text: "Best Rates Guaranteed" },
    { icon: Clock, text: "Fast, Secure & Regulated" },
    { icon: Shield, text: "Real-Time Fees" },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] flex items-center bg-white pt-32 pb-20"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
              Anywhere - Anytime,
              <br />
              <span className="bg-gradient-to-r from-[#FB3A7C] to-rose-600 bg-clip-text text-transparent">
                Money Movers
              </span>
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Secure Money Transfers, FX Solutions, and Payment Accounts for you!
            </p>

            {/* Value Proposition Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {badges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-[#FB3A7C]/30 hover:shadow-md transition-all"
                  >
                    <div className="p-2 bg-[#FB3A7C]/10 rounded-lg">
                      <Icon className="w-5 h-5 text-[#FB3A7C]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      {badge.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Trust Badge */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FB3A7C] to-blue-500 border-2 border-white"
                  />
                ))}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">50,000+ Customers</div>
                <div className="text-xs text-slate-600">Trusted Worldwide</div>
              </div>
            </div>
          </div>

          {/* Right - Calculator */}
          <div ref={calculatorRef} className="relative">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-200">
              <div className="space-y-6">
                {/* You Send */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    You Send
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="number"
                      value={sendAmount}
                      onChange={(e) => setSendAmount(Number(e.target.value))}
                      className="flex-1 px-4 py-4 text-2xl font-bold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#FB3A7C] transition-colors"
                    />
                    <select
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                      className="px-4 py-4 text-lg font-semibold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#FB3A7C] transition-colors cursor-pointer"
                    >
                      {currencies.map((curr) => (
                        <option key={curr.code} value={curr.code}>
                          {curr.flag} {curr.code}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Exchange Icon */}
                <div className="flex justify-center">
                  <div className="p-3 bg-gradient-to-br from-[#FB3A7C] to-rose-600 rounded-full">
                    <ArrowRight className="w-6 h-6 text-white rotate-90" />
                  </div>
                </div>

                {/* Recipient Gets */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Recipient Gets
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={receiveAmount.toFixed(2)}
                      readOnly
                      className="flex-1 px-4 py-4 text-2xl font-bold bg-gradient-to-br from-[#FB3A7C]/5 to-rose-600/5 border-2 border-[#FB3A7C]/20 rounded-xl"
                    />
                    <select
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                      className="px-4 py-4 text-lg font-semibold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#FB3A7C] transition-colors cursor-pointer"
                    >
                      {currencies.map((curr) => (
                        <option key={curr.code} value={curr.code}>
                          {curr.flag} {curr.code}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Rate Info */}
                <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Exchange Rate</span>
                    <span className="font-semibold text-slate-900">
                      1 {fromCurrency} = {exchangeRate} {toCurrency}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Transfer Fee</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Delivery Time</span>
                    <span className="font-semibold text-slate-900">Instant</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button className="group w-full py-5 bg-gradient-to-r from-[#FB3A7C] to-rose-600 text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#FB3A7C]/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                  Send Money Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-xs text-center text-slate-500">
                  Real-time rates • Secure & encrypted • Available 24/7
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
