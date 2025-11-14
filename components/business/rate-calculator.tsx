"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownUp, TrendingDown, Clock, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function RateCalculator() {
  const sectionRef = useRef<HTMLElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);
  const [sendAmount, setSendAmount] = useState(10000);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("GBP");

  const exchangeRate = 0.79;
  const fee = 0;
  const receiveAmount = sendAmount * exchangeRate;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(calculatorRef.current, {
        scrollTrigger: {
          trigger: calculatorRef.current,
          start: "top 70%",
        },
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currencies = [
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "GBP", symbol: "£", name: "British Pound" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
    { code: "AUD", symbol: "A$", name: "Australian Dollar" },
    { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  ];

  const benefits = [
    {
      icon: TrendingDown,
      title: "0% Fees",
      description: "No hidden charges",
    },
    {
      icon: Clock,
      title: "Instant",
      description: "Real-time transfers",
    },
    {
      icon: Shield,
      title: "Secure",
      description: "Bank-level security",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FB3A7C]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Transparent Pricing,
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#FB3A7C] to-rose-600 bg-clip-text text-transparent">
                Zero Hidden Fees
              </span>
            </h2>
            <p className="text-lg text-slate-600">
              Calculate exactly what you'll pay and what your recipient gets
            </p>
          </div>

          {/* Calculator Card */}
          <div
            ref={calculatorRef}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-200/50"
          >
            {/* Send Amount */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                You Send
              </label>
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <input
                    type="number"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(Number(e.target.value))}
                    className="w-full px-6 py-4 text-2xl font-bold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#FB3A7C] transition-colors"
                  />
                </div>
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="px-6 py-4 text-lg font-semibold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#FB3A7C] transition-colors cursor-pointer"
                >
                  {currencies.map((curr) => (
                    <option key={curr.code} value={curr.code}>
                      {curr.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Exchange Icon */}
            <div className="flex justify-center my-6">
              <div className="p-3 bg-gradient-to-br from-[#FB3A7C] to-rose-600 rounded-full">
                <ArrowDownUp className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Receive Amount */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Recipient Gets
              </label>
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={receiveAmount.toFixed(2)}
                    readOnly
                    className="w-full px-6 py-4 text-2xl font-bold bg-gradient-to-br from-[#FB3A7C]/5 to-rose-600/5 border-2 border-[#FB3A7C]/20 rounded-xl focus:outline-none"
                  />
                </div>
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="px-6 py-4 text-lg font-semibold bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-[#FB3A7C] transition-colors cursor-pointer"
                >
                  {currencies.map((curr) => (
                    <option key={curr.code} value={curr.code}>
                      {curr.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Rate Info */}
            <div className="bg-slate-50 rounded-xl p-6 mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-slate-600">Exchange Rate</span>
                <span className="font-bold text-slate-900">
                  1 {fromCurrency} = {exchangeRate} {toCurrency}
                </span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-slate-600">Transfer Fee</span>
                <span className="font-bold text-green-600">
                  {fee === 0 ? "FREE" : `$${fee}`}
                </span>
              </div>
              <div className="h-px bg-slate-200 my-4" />
              <div className="flex justify-between items-center">
                <span className="text-slate-600 font-semibold">Total Cost</span>
                <span className="text-2xl font-bold text-slate-900">
                  {sendAmount.toLocaleString()} {fromCurrency}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full py-5 bg-gradient-to-r from-[#FB3A7C] to-rose-600 text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#FB3A7C]/30 hover:scale-[1.02] transition-all">
              Get Started Now
            </button>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-200">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-3 bg-gradient-to-br from-[#FB3A7C]/10 to-rose-600/10 rounded-xl mb-3">
                      <Icon className="w-6 h-6 text-[#FB3A7C]" />
                    </div>
                    <div className="font-bold text-slate-900 mb-1">{benefit.title}</div>
                    <div className="text-sm text-slate-600">{benefit.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
