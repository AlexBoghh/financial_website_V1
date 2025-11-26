"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BusinessHeroV3() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(contentRef.current?.children || [], {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      }).from(
        imageRef.current,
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

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] pt-32 pb-20"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-8 text-white">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              The only business account you need to go global
            </h1>

            <p className="text-xl text-white/90 leading-relaxed max-w-xl">
              Save up to 19x on international fees. Manage your money in 50+
              currencies and send payments to 160 countries.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/business/contact-sales" className="group px-8 py-4 bg-white text-[#1a4d2e] font-semibold rounded-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                Open an account
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/business/contact-sales" className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:border-white/50 hover:bg-white/10 transition-all backdrop-blur-sm text-center">
                Talk to sales
              </Link>
            </div>

            <div className="pt-4 text-sm text-white/70">
              No hidden fees • Set up in 5 minutes
            </div>
          </div>

          {/* Right Image - Dashboard Mockup */}
          <div ref={imageRef} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* You can replace this with an actual image */}
              <div className="aspect-[4/3] bg-white p-6">
                <div className="w-full h-full bg-slate-50 rounded-lg shadow-inner p-6">
                  {/* Fake dashboard UI */}
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#1a4d2e]"></div>
                        <div className="font-bold text-slate-900 text-lg">
                          Business Dashboard
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                      </div>
                    </div>

                    {/* Balance cards */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { curr: "GBP", flag: "🇬🇧", amount: "£12,450.00" },
                        { curr: "EUR", flag: "🇪🇺", amount: "€8,320.50" },
                        { curr: "USD", flag: "🇺🇸", amount: "$15,680.25" },
                      ].map((account) => (
                        <div
                          key={account.curr}
                          className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">{account.flag}</span>
                            <div className="text-xs font-semibold text-slate-500">
                              {account.curr}
                            </div>
                          </div>
                          <div className="text-lg font-bold text-slate-900">
                            {account.amount}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Transaction list */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-600 mb-3">
                        Recent Transactions
                      </div>
                      {[
                        { name: "Supplier Payment", amount: "-$2,450", status: "Completed" },
                        { name: "Client Invoice", amount: "+£3,200", status: "Received" },
                        { name: "Salary Payment", amount: "-€1,850", status: "Processing" },
                      ].map((tx, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#1a4d2e]/10 flex items-center justify-center">
                              <div className="w-3 h-3 rounded-full bg-[#1a4d2e]"></div>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900">
                                {tx.name}
                              </div>
                              <div className="text-xs text-slate-500">{tx.status}</div>
                            </div>
                          </div>
                          <div className={`text-sm font-bold ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-slate-900'}`}>
                            {tx.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 border border-slate-200">
              <div className="flex items-center gap-4">
                <div>
                  <div className="text-3xl font-bold text-[#1a4d2e]">50,000+</div>
                  <div className="text-sm text-slate-600">Businesses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
