"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function ImageTextSection2() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left - Image */}
          <div className="relative h-[600px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/image-2.png"
              alt="Person using mobile app"
              fill
              className="object-cover"
              priority
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Right - Text Content */}
          <div className="space-y-8">
            {/* Heading */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Send Money{" "}
              <span className="bg-gradient-to-r from-[#88B04B] to-[#6FA832] bg-clip-text text-transparent">
                On The Go
              </span>
            </h2>

            {/* Description */}
            <p className="text-xl md:text-2xl text-slate-600 font-light leading-relaxed">
              Transfer money anytime, anywhere with our mobile app. Track your transactions in real-time and stay in control of your finances.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="group px-10 py-4 bg-gradient-to-r from-[#88B04B] to-[#6FA832] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[#88B04B]/30 hover:scale-105 transition-all flex items-center gap-3">
                Download App
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
