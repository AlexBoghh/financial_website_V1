"use client";

import { Lock, Smartphone, Bell, Users, FileCheck, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Advanced Security",
    description: "Bank-level encryption, multi-factor authentication, and PSD2 & GDPR compliance ensure your money and data are always protected."
  },
  {
    icon: Smartphone,
    title: "Mobile & Web Apps",
    description: "Send money on the go with our iOS and Android apps, or use our intuitive web platform from any browser."
  },
  {
    icon: Bell,
    title: "Real-Time Notifications",
    description: "Get instant SMS and email updates on every step of your transfer from initiation to delivery."
  },
  {
    icon: Users,
    title: "Save Recipients",
    description: "Store recipient details securely for faster repeat transfers to family, friends, and businesses."
  },
  {
    icon: FileCheck,
    title: "Easy Verification",
    description: "Quick and simple identity verification process gets you started in minutes, not days."
  },
  {
    icon: TrendingUp,
    title: "Rate Alerts",
    description: "Set target exchange rates and receive alerts when your preferred rate is available."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Advanced Features
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need for seamless international money transfers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-[#AE0059]/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-[#AE0059]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
