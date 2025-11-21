"use client";

import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, Globe2 } from "lucide-react";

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
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Enterprise-Grade Security & Compliance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your business payments are protected by industry-leading security and regulatory compliance.
          </p>
        </motion.div>

        {/* Compliance Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
          {compliance.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-[#2d5f3f] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-50 border border-gray-200 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Trusted by Leading Businesses</h3>
            <p className="text-gray-600">
              Join thousands of businesses that trust USI FX for their international payments
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-50">
            <div className="text-gray-400 font-bold text-2xl">ACME Corp</div>
            <div className="text-gray-400 font-bold text-2xl">TechStart</div>
            <div className="text-gray-400 font-bold text-2xl">GlobalCo</div>
            <div className="text-gray-400 font-bold text-2xl">Innovate</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
