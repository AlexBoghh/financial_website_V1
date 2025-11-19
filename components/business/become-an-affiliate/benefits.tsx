"use client";

import { motion } from "framer-motion";
import { DollarSign, Users, BarChart3, HeadphonesIcon, Sparkles, Clock } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Competitive Commissions",
    description: "Earn up to 15% commission on every successful referral. The more you refer, the more you earn with our tiered commission structure.",
  },
  {
    icon: Users,
    title: "Dedicated Support Team",
    description: "Get personalized support from our affiliate team. We're here to help you succeed with marketing materials, training, and dedicated assistance.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Tracking",
    description: "Access your affiliate dashboard 24/7 to track clicks, conversions, and earnings in real-time. Full transparency on your performance.",
  },
  {
    icon: HeadphonesIcon,
    title: "Marketing Resources",
    description: "Access professionally designed banners, landing pages, email templates, and promotional content to maximize your conversions.",
  },
  {
    icon: Sparkles,
    title: "High Conversion Rates",
    description: "Partner with a trusted brand. Our competitive rates and excellent service mean higher conversion rates for your referrals.",
  },
  {
    icon: Clock,
    title: "30-Day Cookie Duration",
    description: "Earn commissions on referrals for up to 30 days after the initial click. More time means more opportunities to convert.",
  },
];

export default function AffiliateBenefits() {
  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Why Partner With Us?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Join a program designed to help you succeed. We provide everything you need
            to earn competitive commissions while promoting a service businesses love.
          </motion.p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#2d5f3f] transition-colors">
                  {benefit.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
