"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Safari } from "@/components/ui/safari";

const features = [
  "Real-time payment tracking",
  "Automated reconciliation",
  "Multi-level approval workflows",
  "Detailed transaction history"
];

export default function DashboardPreview() {
  return (
    <section className="relative py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left: Browser Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative [&_.dark\:fill-\[\#404040\]]:!fill-[#E5E5E5] [&_.dark\:fill-\[\#262626\]]:!fill-white"
          >
            <Safari
              imageSrc="/dashboard-business.png"
              url="app.usimoney.com/dashboard"
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Visibility & Control
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our intuitive dashboard gives you complete oversight of all your international payments.
              Track transactions, manage approvals, and reconcile payments all in one place.
            </p>

            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#2d5f3f] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
