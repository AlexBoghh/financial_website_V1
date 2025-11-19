"use client";

import { motion } from "framer-motion";
import {
  Percent,
  Handshake,
  Code,
  Headphones,
  BarChart3,
  Award,
  FileText,
  Globe
} from "lucide-react";

const benefits = [
  {
    icon: Percent,
    title: "Competitive Revenue Share",
    description: "Earn up to 20% revenue share on all referred business transactions. The more your clients use our platform, the more you earn.",
  },
  {
    icon: Handshake,
    title: "Dedicated Partnership Manager",
    description: "Work with a dedicated account manager who understands your business and helps maximize your partnership potential.",
  },
  {
    icon: Code,
    title: "API & White Label Options",
    description: "Integrate our payment solutions directly into your platform with our robust API or offer white-labeled solutions to your clients.",
  },
  {
    icon: Headphones,
    title: "Priority Support",
    description: "24/7 priority support for you and your referred clients. Dedicated support team ensures smooth onboarding and operations.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Access comprehensive dashboards to track referrals, conversions, revenue, and client activity in real-time.",
  },
  {
    icon: Award,
    title: "Performance Incentives",
    description: "Unlock bonus commissions and exclusive benefits as you grow. Our tiered structure rewards high-performing partners.",
  },
  {
    icon: FileText,
    title: "Co-Branded Marketing",
    description: "Access professionally designed marketing materials, landing pages, and sales collateral customized with your branding.",
  },
  {
    icon: Globe,
    title: "Global Network Access",
    description: "Join a network of 200+ partner businesses worldwide. Share insights, best practices, and growth opportunities.",
  },
];

export default function BusinessAffiliateBenefits() {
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
            Why Partner With GlobalPay?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Join a partnership program designed to help your business thrive. We provide
            the tools, support, and incentives you need to succeed together.
          </motion.p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#2d5f3f] transition-colors">
                  {benefit.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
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
