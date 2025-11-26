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
import { containerVariants, cardVariants } from "@/lib/animations";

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
    <section id="benefits" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Why Partner With GlobalPay?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Join a partnership program designed to help your business thrive. We provide
            the tools, support, and incentives you need to succeed together.
          </motion.p>
        </div>

        {/* Benefits grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 md:p-6 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300 will-change-transform"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>

                <h3 className="text-sm md:text-lg font-bold text-gray-900 mb-1 md:mb-2 group-hover:text-[#2d5f3f] transition-colors">
                  {benefit.title}
                </h3>

                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
