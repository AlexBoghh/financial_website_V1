"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowRight, TrendingDown, Clock, Shield } from "lucide-react";

export default function IndividualsHeroV2() {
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
          y: 80,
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
    { icon: Clock, text: "Fast & Secure" },
    { icon: Shield, text: "FCA Regulated" },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Split Background */}
      <div className="absolute inset-0 flex">
        {/* Left Half - Pantone Classic Blue */}
        <div className="w-1/2 bg-gradient-to-br from-[#0F4C81] to-[#1565A8]" />
        {/* Right Half - Light */}
        <div className="w-1/2 bg-gradient-to-bl from-slate-50 to-blue-50/30" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Centered Content */}
        <div ref={contentRef} className="max-w-4xl mx-auto text-center space-y-8 mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-white">Anywhere - Anytime,</span>
            <br />
            <span className="bg-gradient-to-r from-[#0F4C81] to-[#1565A8] bg-clip-text text-transparent">
              Money Movers
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Secure Money Transfers, FX Solutions, and Payment Accounts for you!
          </p>

          {/* Value Proposition Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            {badges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border border-slate-200 shadow-md hover:shadow-lg hover:scale-105 transition-all"
                >
                  <div className="p-2 bg-[#0F4C81]/10 rounded-lg">
                    <Icon className="w-5 h-5 text-[#0F4C81]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    {badge.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Calculator Card - Centered */}
        <div ref={calculatorRef} className="max-w-2xl mx-auto">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-200">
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
                    className="flex-1 px-4 py-4 text-2xl font-bold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#0F4C81] transition-colors"
                  />
                  <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="px-4 py-4 text-lg font-semibold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#0F4C81] transition-colors cursor-pointer"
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
                <div className="p-3 bg-gradient-to-br from-[#0F4C81] to-[#1565A8] rounded-full">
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
                    className="flex-1 px-4 py-4 text-2xl font-bold bg-gradient-to-br from-[#0F4C81]/5 to-[#1565A8]/5 border-2 border-[#0F4C81]/20 rounded-xl"
                  />
                  <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="px-4 py-4 text-lg font-semibold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#0F4C81] transition-colors cursor-pointer"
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
              <button className="group w-full py-5 bg-gradient-to-r from-[#0F4C81] to-[#1565A8] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#0F4C81]/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                Send Money Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-xs text-center text-slate-500">
                Real-time rates • Secure & encrypted • Available 24/7
              </p>
            </div>
          </div>

          {/* Trust Badge Below Calculator */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#1565A8] border-2 border-white"
                />
              ))}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">50,000+ Customers</div>
              <div className="text-xs text-slate-600">Trusted Worldwide</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
