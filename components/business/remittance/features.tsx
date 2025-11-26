"use client";

import { motion } from "framer-motion";
import {
  Upload,
  Zap,
  Shield,
  BarChart3,
  Users,
  Workflow
} from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const features = [
  {
    icon: Upload,
    title: "Bulk Upload",
    description: "Upload CSV files with thousands of payment instructions. Process mass payouts efficiently with automated validation and error handling."
  },
  {
    icon: Zap,
    title: "Instant Processing",
    description: "Real-time payment processing with instant confirmations. Most transfers complete within minutes, not days."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption, multi-factor authentication, and role-based access control to protect your business payments."
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track payment status, monitor exchange rates, generate reports, and gain insights into your global payment operations."
  },
  {
    icon: Users,
    title: "Multi-User Access",
    description: "Create team members with custom permissions. Separate roles for initiators, approvers, and administrators."
  },
  {
    icon: Workflow,
    title: "Approval Workflows",
    description: "Set up multi-level approval processes. Define payment limits and authorization rules that match your business policies."
  }
];

export default function BusinessRemittanceFeatures() {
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
            Built for Enterprise Scale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Everything your business needs to manage international payments efficiently and securely.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="bg-gray-50 border border-gray-200 p-5 md:p-8 rounded-2xl hover:border-gray-300 transition-colors will-change-transform"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-[#2d5f3f] rounded-xl flex items-center justify-center mb-4 md:mb-6">
                <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
