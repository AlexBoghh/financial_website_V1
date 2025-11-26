"use client";

import { motion } from "framer-motion";
import { Smartphone, Clock, Shield } from "lucide-react";
import { Iphone } from "@/components/ui/iphone";
import MobileAppAnimation from "./mobile-app-animation";

const mobileFeatures = [
  {
    icon: Smartphone,
    title: "On-the-Go Management",
    description: "Approve payments and monitor transfers from anywhere"
  },
  {
    icon: Clock,
    title: "Real-Time Notifications",
    description: "Get instant alerts for payment status updates"
  },
  {
    icon: Shield,
    title: "Secure Access",
    description: "Biometric authentication and encrypted connections"
  }
];

export default function MobileAccess() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Manage Payments Anywhere
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Access your business payment platform on any device. Our mobile and web apps give you
              full control of your international payments, whether you're in the office or on the move.
            </p>

            <div className="space-y-6">
              {mobileFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2d5f3f] rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Mobile Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-2 flex justify-center [&_.dark\:fill-\[\#404040\]]:!fill-[#E5E5E5] [&_.dark\:fill-\[\#262626\]]:!fill-white"
          >
            <div className="w-[300px]">
              <Iphone>
                <MobileAppAnimation />
              </Iphone>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
