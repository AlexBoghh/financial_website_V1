"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building, CheckCircle, ArrowRight, Copy, Lock } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function PaymentAccounts() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current?.children || [], {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 75%",
        },
        y: 100,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const accounts = [
    {
      currency: "GBP",
      currencyName: "British Pound",
      flag: "🇬🇧",
      accountNumber: "12345678",
      sortCode: "04-00-04",
      iban: "GB29 NWBK 6016 1331 9268 19",
      swift: "NWBKGB2L",
      benefits: [
        "Receive payments like a UK business",
        "No currency conversion fees",
        "Same-day settlements available",
        "Full FCA regulation compliance",
      ],
      gradient: "from-blue-600 to-indigo-700",
      bgGradient: "from-blue-50 to-indigo-50",
    },
    {
      currency: "EUR",
      currencyName: "Euro",
      flag: "🇪🇺",
      accountNumber: "FR1420041010050500013M02606",
      sortCode: null,
      iban: "DE89 3704 0044 0532 0130 00",
      swift: "COBADEFF",
      benefits: [
        "Accept SEPA payments across Europe",
        "Lower transaction costs",
        "Instant EUR transfers",
        "Multi-country accessibility",
      ],
      gradient: "from-purple-600 to-violet-700",
      bgGradient: "from-purple-50 to-violet-50",
    },
    {
      currency: "USD",
      currencyName: "US Dollar",
      flag: "🇺🇸",
      accountNumber: "1234567890",
      sortCode: null,
      iban: null,
      swift: "CHASUS33",
      achRouting: "026009593",
      benefits: [
        "Receive ACH and wire transfers",
        "No minimum balance required",
        "FDIC insured accounts",
        "Local US banking infrastructure",
      ],
      gradient: "from-[#FB3A7C] to-rose-600",
      bgGradient: "from-pink-50 to-rose-50",
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Local Payment Accounts
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#FB3A7C] to-rose-600 bg-clip-text text-transparent">
              Globally Accessible
            </span>
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            Get local bank account details in multiple currencies. Accept
            payments from customers worldwide as if you're a local business.
          </p>
        </div>

        {/* Account Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {accounts.map((account, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br ${account.bgGradient} rounded-3xl p-8 border-2 border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-300`}
            >
              {/* Gradient border on hover */}
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${account.gradient} opacity-0 group-hover:opacity-100 transition-opacity -z-10`}
                style={{ padding: "3px" }}
              >
                <div className={`w-full h-full bg-gradient-to-br ${account.bgGradient} rounded-3xl`} />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="text-5xl">{account.flag}</div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">
                      {account.currency}
                    </div>
                    <div className="text-sm text-slate-600">
                      {account.currencyName}
                    </div>
                  </div>
                </div>
                <div className={`p-3 bg-gradient-to-br ${account.gradient} rounded-xl`}>
                  <Building className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Account Details */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 mb-6 space-y-4">
                {account.accountNumber && (
                  <div className="group/item">
                    <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">
                      Account Number
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-sm font-semibold text-slate-900">
                        {account.accountNumber}
                      </div>
                      <button
                        onClick={() => copyToClipboard(account.accountNumber!)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover/item:opacity-100"
                      >
                        <Copy className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>
                  </div>
                )}

                {account.sortCode && (
                  <div className="group/item">
                    <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">
                      Sort Code
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-sm font-semibold text-slate-900">
                        {account.sortCode}
                      </div>
                      <button
                        onClick={() => copyToClipboard(account.sortCode!)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover/item:opacity-100"
                      >
                        <Copy className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>
                  </div>
                )}

                {account.iban && (
                  <div className="group/item">
                    <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">
                      IBAN
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-xs font-semibold text-slate-900">
                        {account.iban}
                      </div>
                      <button
                        onClick={() => copyToClipboard(account.iban!)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover/item:opacity-100"
                      >
                        <Copy className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>
                  </div>
                )}

                {account.swift && (
                  <div className="group/item">
                    <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">
                      SWIFT/BIC
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-sm font-semibold text-slate-900">
                        {account.swift}
                      </div>
                      <button
                        onClick={() => copyToClipboard(account.swift!)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover/item:opacity-100"
                      >
                        <Copy className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>
                  </div>
                )}

                {account.achRouting && (
                  <div className="group/item">
                    <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">
                      ACH Routing
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-sm font-semibold text-slate-900">
                        {account.achRouting}
                      </div>
                      <button
                        onClick={() => copyToClipboard(account.achRouting!)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors opacity-0 group-hover/item:opacity-100"
                      >
                        <Copy className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Benefits */}
              <div className="space-y-3 mb-6">
                {account.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-relaxed">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Security Badge */}
              <div className="flex items-center gap-2 pt-6 border-t border-slate-200">
                <Lock className="w-4 h-4 text-slate-500" />
                <span className="text-xs text-slate-600 font-medium">
                  Secured & Regulated Account
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link href="/business/contact-sales" className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#FB3A7C] to-rose-600 text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#FB3A7C]/30 hover:scale-105 transition-all">
            Open Your Accounts Today
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="text-sm text-slate-500 mt-4">
            Free to set up • No monthly fees • Instant activation
          </p>
        </div>
      </div>
    </section>
  );
}
