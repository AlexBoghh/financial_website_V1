"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, ArrowUpDown } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import { motion } from "motion/react";
import CountUp from "@/components/CountUp";
import Link from "next/link";

export default function CurrencyConverterSection() {
  const [fromAmount, setFromAmount] = useState(100);
  const [toAmount, setToAmount] = useState(8511);
  const [prevToAmount, setPrevToAmount] = useState(8511);
  const [rate, setRate] = useState(85.11);

  // Animate the exchange rate and amounts
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random rate fluctuation between 84.50 and 85.80
      const newRate = (84.5 + Math.random() * 1.3).toFixed(2);
      const calculatedAmount = parseFloat((fromAmount * parseFloat(newRate)).toFixed(2));

      setRate(parseFloat(newRate));
      setPrevToAmount(toAmount);
      setToAmount(calculatedAmount);
    }, 3000);

    return () => clearInterval(interval);
  }, [fromAmount, toAmount]);

  return (
    <section className="py-32 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left - Text Content */}
          <div className="space-y-8">
            {/* Heading */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              Real-Time{" "}
              <span className="bg-gradient-to-r from-[#88B04B] to-[#6FA832] bg-clip-text text-transparent">
                Exchange Rates
              </span>
            </h2>

            {/* Description */}
            <p className="text-xl md:text-2xl text-slate-600 font-normal leading-relaxed">
              Always get the mid-market rate. No hidden markups, no surprises. What you see is exactly what you get.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <Link href="/individuals/rate-calculator" className="group px-10 py-4 bg-gradient-to-r from-[#88B04B] to-[#6FA832] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#88B04B]/30 hover:scale-105 transition-all flex items-center gap-3 inline-flex">
                Check Live Rates
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
              </Link>
            </div>
          </div>

          {/* Right - Simple Currency Converter */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md">
              {/* Converter */}
              <div className="relative">
                {/* From Currency */}
                <div className="bg-slate-100 rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-5xl font-extrabold text-slate-900">
                      {fromAmount}
                    </div>
                    <div className="flex items-center gap-3">
                      <ReactCountryFlag
                        countryCode="US"
                        svg
                        style={{
                          width: '3rem',
                          height: '3rem',
                          borderRadius: '9999px',
                          objectFit: 'cover'
                        }}
                      />
                      <div className="text-3xl font-bold text-slate-900">USD</div>
                    </div>
                  </div>
                </div>

                {/* Swap Button - Overlapping */}
                <div className="flex justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <motion.button
                    className="w-14 h-14 rounded-full bg-[#88B04B] flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowUpDown className="w-6 h-6 text-white" strokeWidth={3} />
                  </motion.button>
                </div>

                {/* To Currency */}
                <div className="bg-slate-100 rounded-2xl p-6 mt-2">
                  <div className="flex items-center justify-between">
                    <div className="text-5xl font-extrabold text-slate-900">
                      <CountUp
                        from={prevToAmount}
                        to={toAmount}
                        duration={1.5}
                        separator=","
                        className="text-5xl font-extrabold text-slate-900"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <ReactCountryFlag
                        countryCode="IN"
                        svg
                        style={{
                          width: '3rem',
                          height: '3rem',
                          borderRadius: '9999px',
                          objectFit: 'cover'
                        }}
                      />
                      <div className="text-3xl font-bold text-slate-900">INR</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
