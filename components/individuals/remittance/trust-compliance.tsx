"use client";

import { Shield, Lock, CheckCircle2 } from "lucide-react";

export default function TrustCompliance() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Your Money is Protected
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Regulated by the Financial Conduct Authority and fully compliant with PSD2 and GDPR regulations.
            </p>
          </div>

          {/* Compliance Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-[#AE0059]" />
              </div>
              <div className="font-bold text-gray-900 mb-2">FCA Regulated</div>
              <p className="text-sm text-gray-600">Financial Conduct Authority</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-[#AE0059]" />
              </div>
              <div className="font-bold text-gray-900 mb-2">PSD2 Compliant</div>
              <p className="text-sm text-gray-600">Payment Services Directive</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-[#AE0059]" />
              </div>
              <div className="font-bold text-gray-900 mb-2">GDPR Protected</div>
              <p className="text-sm text-gray-600">Data protection guaranteed</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-[#AE0059]" />
              </div>
              <div className="font-bold text-gray-900 mb-2">256-bit SSL</div>
              <p className="text-sm text-gray-600">Bank-level encryption</p>
            </div>
          </div>

          {/* Security Features */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#AE0059]/10 flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-[#AE0059]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">2-Factor Authentication</h4>
                    <p className="text-sm text-gray-600">Extra security for every transaction</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#AE0059]/10 flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-[#AE0059]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Fraud Monitoring</h4>
                    <p className="text-sm text-gray-600">24/7 automated fraud detection</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#AE0059]/10 flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-[#AE0059]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Safeguarded Funds</h4>
                    <p className="text-sm text-gray-600">Protected in segregated accounts</p>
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
