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
            Built for Enterprise Scale
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything your business needs to manage international payments efficiently and securely.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 border border-gray-200 p-8 rounded-2xl hover:border-gray-300 transition-colors"
            >
              <div className="w-14 h-14 bg-[#2d5f3f] rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
