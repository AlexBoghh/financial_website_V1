"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BusinessHeroV2() {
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
      className="relative min-h-[85vh] flex items-center bg-white pt-32 pb-20"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-8">
            <div className="inline-block px-4 py-2 bg-[#FB3A7C]/10 rounded-full">
              <span className="text-sm font-semibold text-[#FB3A7C]">
                For Businesses
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
              La única cuenta de empresa que necesitas para ser global
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Ahorra hasta un 19 veces en comisiones internacionales. Gestiona
              tu dinero en más de 50 divisas y envía pagos a 160 países.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/business/contact-sales" className="group px-8 py-4 bg-[#FB3A7C] text-white font-semibold rounded-lg hover:bg-[#E5326B] transition-all flex items-center justify-center gap-2">
                Abrir cuenta
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/business/contact-sales" className="px-8 py-4 border-2 border-slate-300 text-slate-900 font-semibold rounded-lg hover:border-slate-400 transition-all text-center">
                Habla con ventas
              </Link>
            </div>

            <div className="pt-4 text-sm text-slate-500">
              Sin comisiones ocultas • Configuración en 5 minutos
            </div>
          </div>

          {/* Right Image - Dashboard Mockup */}
          <div ref={imageRef} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
              {/* Mockup placeholder - you can replace with actual image */}
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                <div className="w-full h-full bg-white rounded-lg shadow-lg p-6">
                  {/* Fake dashboard UI */}
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                      <div className="font-bold text-slate-900">Dashboard</div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                      </div>
                    </div>

                    {/* Balance cards */}
                    <div className="grid grid-cols-3 gap-3">
                      {["GBP", "EUR", "USD"].map((currency) => (
                        <div
                          key={currency}
                          className="p-4 bg-slate-50 rounded-lg border border-slate-200"
                        >
                          <div className="text-xs text-slate-500 mb-1">
                            {currency}
                          </div>
                          <div className="text-lg font-bold text-slate-900">
                            {currency === "GBP" && "£12,450"}
                            {currency === "EUR" && "€8,320"}
                            {currency === "USD" && "$15,680"}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Transaction list */}
                    <div className="space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#FB3A7C]/10"></div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900">
                                Payment {i}
                              </div>
                              <div className="text-xs text-slate-500">
                                Completed
                              </div>
                            </div>
                          </div>
                          <div className="text-sm font-bold text-slate-900">
                            +$1,250
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-slate-200">
              <div className="text-3xl font-bold text-[#FB3A7C]">50K+</div>
              <div className="text-sm text-slate-600">Empresas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
