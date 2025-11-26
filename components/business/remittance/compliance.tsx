"use client";

import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, Globe2 } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const compliance = [
  {
    icon: Shield,
    title: "FCA Regulated",
    description: "Authorized and regulated by the Financial Conduct Authority (FCA) in the UK"
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description: "256-bit encryption, SOC 2 Type II certified, and PCI DSS compliant"
  },
  {
    icon: FileCheck,
    title: "AML/KYC Compliant",
    description: "Robust anti-money laundering and know-your-customer procedures"
  },
  {
    icon: Globe2,
    title: "Global Licenses",
    description: "Licensed to operate in 200+ countries with local regulatory compliance"
  }
];

export default function Compliance() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Enterprise-Grade Security & Compliance
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Your business payments are protected by industry-leading security and regulatory compliance.
          </motion.p>
        </div>

        {/* Compliance Grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 max-w-7xl mx-auto mb-10 md:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {compliance.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="text-center will-change-transform"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#2d5f3f] rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4">
                <item.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-sm md:text-lg font-bold text-gray-900 mb-1 md:mb-2">{item.title}</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="bg-gray-50 border border-gray-200 rounded-2xl p-5 md:p-8"
        >
          <div className="text-center mb-6 md:mb-8">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Trusted by Leading Businesses</h3>
            <p className="text-sm md:text-base text-gray-600">
              Join thousands of businesses that trust USI FX for their international payments
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 items-center justify-items-center opacity-50">
            <div className="text-gray-400 font-bold text-lg md:text-2xl">ACME Corp</div>
            <div className="text-gray-400 font-bold text-lg md:text-2xl">TechStart</div>
            <div className="text-gray-400 font-bold text-lg md:text-2xl">GlobalCo</div>
            <div className="text-gray-400 font-bold text-lg md:text-2xl">Innovate</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
