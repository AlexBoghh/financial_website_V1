"use client";

import React from "react";
import CardStackExample from "@/components/kokonutui/card-stack";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function WhyUSI() {
  return (
    <>
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">

            {/* Grid Layout */}
            <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">

              {/* Left Side - Content */}
              <div className="flex flex-col justify-center space-y-8 relative">
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-slate-900">
                  Save more on every transfer
                </h2>
                <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
                  Compare the real cost of sending £1,000. See exactly how much you save with transparent pricing and the mid-market exchange rate.
                </p>

                {/* Decorative Divider */}
                <div className="flex items-center gap-4 py-4">
                  <div className="h-1 w-24 bg-gradient-to-r from-[#AE0059] via-[#E5007D] to-[#FB9D0C] rounded-full"></div>
                </div>

                {/* Avatar Stack with Social Proof */}
                <div className="flex items-center gap-4">
                  {/* Avatar Stack */}
                  <div className="flex -space-x-3">
                    <Avatar className="border-2 border-white w-12 h-12">
                      <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="User 1" />
                      <AvatarFallback>U1</AvatarFallback>
                    </Avatar>
                    <Avatar className="border-2 border-white w-12 h-12">
                      <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="User 2" />
                      <AvatarFallback>U2</AvatarFallback>
                    </Avatar>
                    <Avatar className="border-2 border-white w-12 h-12">
                      <AvatarImage src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" alt="User 3" />
                      <AvatarFallback>U3</AvatarFallback>
                    </Avatar>
                    <Avatar className="border-2 border-white w-12 h-12">
                      <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="User 4" />
                      <AvatarFallback>U4</AvatarFallback>
                    </Avatar>
                    <Avatar className="border-2 border-white w-12 h-12">
                      <AvatarImage src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop" alt="User 5" />
                      <AvatarFallback>U5</AvatarFallback>
                    </Avatar>
                  </div>

                  {/* Text */}
                  <div>
                    <p className="text-base font-semibold text-slate-900">
                      Join 50,000+ users
                    </p>
                    <p className="text-sm text-slate-600">
                      Trusted by people in 150+ countries
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - Card Stack */}
              <div className="relative flex items-center justify-center">
                <CardStackExample />
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
