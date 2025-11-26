"use client";

import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  CreditCard,
  CreditCardFlipper,
  CreditCardFront,
  CreditCardBack,
  CreditCardChip,
  CreditCardNumber,
  CreditCardName,
  CreditCardExpiry,
  CreditCardMagStripe,
  CreditCardLogo,
} from "@/components/ui/shadcn-io/credit-card";

export default function CommissionStructure() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Headline & CTA */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Simple & Transparent Rewards
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Earn credits for every successful referral. It's that simple.
              </p>

              {/* Credit Card Display */}
              <div className="mb-8">
                <CreditCard className="w-full max-w-md">
                  <CreditCardFlipper>
                    <CreditCardFront
                      className="bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]"
                      safeArea={24}
                    >
                      <CreditCardChip className="top-8" />

                      <div className="absolute bottom-0 left-0 right-0 pb-6">
                        <CreditCardNumber className="text-white mb-4 text-2xl">
                          £10 CREDIT
                        </CreditCardNumber>
                        <div className="flex justify-between items-end">
                          <div>
                            <CreditCardName className="text-white/80 text-xs mb-1">
                              Referral Reward
                            </CreditCardName>
                            <CreditCardExpiry className="text-white text-sm">
                              Valid 12 months
                            </CreditCardExpiry>
                          </div>
                          <div className="text-white/90 text-xs font-semibold">
                            USI MONEY
                          </div>
                        </div>
                      </div>
                    </CreditCardFront>

                    <CreditCardBack className="bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]">
                      <CreditCardMagStripe />
                      <div className="absolute bottom-0 left-0 right-0 pb-6">
                        <p className="text-white/80 text-xs mb-2">
                          Earn £10 credit for every successful referral
                        </p>
                        <p className="text-white text-sm font-semibold">
                          Unlimited earning potential
                        </p>
                      </div>
                    </CreditCardBack>
                  </CreditCardFlipper>
                </CreditCard>
              </div>

              <Link href="/individuals/affiliate" className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold text-lg hover:bg-gray-800 transition-all">
                Get Your Referral Code
                <ArrowRight className="w-5 h-5" />
              </Link>

              <p className="text-sm text-gray-500 mt-6">
                * Credits are valid for 12 months from the date they are issued
              </p>
            </div>

            {/* Right Side - Requirements & Benefits */}
            <div className="space-y-6">
              {/* Requirements */}
              <div className="bg-white rounded-2xl p-8 border-2 border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">How You Earn</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                      1
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Referral Signs Up</div>
                      <div className="text-sm text-gray-600">They register using your unique referral code</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                      2
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Account Verified</div>
                      <div className="text-sm text-gray-600">They complete the verification process</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                      3
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">First Transfer</div>
                      <div className="text-sm text-gray-600">They make their first transfer of £10 or more</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                      4
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">You Get Paid</div>
                      <div className="text-sm text-gray-600">£10 credit added to your account automatically</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#AE0059] flex-shrink-0" />
                    <span className="text-sm text-gray-700">Unlimited referrals - no cap on earnings</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#AE0059] flex-shrink-0" />
                    <span className="text-sm text-gray-700">Credits can be used for your own transfers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#AE0059] flex-shrink-0" />
                    <span className="text-sm text-gray-700">Track all your referrals in your dashboard</span>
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
