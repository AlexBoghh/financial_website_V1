"use client";

import { motion } from "framer-motion";
import {
  Send,
  Clock,
  Shield,
  Bell,
  Users,
  Globe,
  Smartphone,
  Fingerprint
} from "lucide-react";

const features = [
  {
    icon: Send,
    title: "Instant Transfers",
    description: "Send money to loved ones in seconds. Track your transfers in real-time from your mobile device.",
  },
  {
    icon: Clock,
    title: "24/7 Access",
    description: "Send money anytime, anywhere. Full control of your international transfers on the go.",
  },
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "Your data is protected with 256-bit encryption and multi-factor authentication.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Get instant alerts when your money arrives, rate changes, and transfer updates.",
  },
  {
    icon: Users,
    title: "Save Recipients",
    description: "Easily save and manage your frequent recipients for faster future transfers.",
  },
  {
    icon: Globe,
    title: "120+ Countries",
    description: "Send money to over 120 countries with competitive exchange rates.",
  },
  {
    icon: Smartphone,
    title: "Intuitive Interface",
    description: "Clean, user-friendly design makes sending money simple and stress-free.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Login",
    description: "Quick and secure access with Face ID, Touch ID, or fingerprint authentication.",
  },
];

export default function AppFeatures() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Everything You Need in One App
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Powerful features designed to make sending money to loved ones
            faster, easier, and more secure than ever before.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:border-[#AE0059]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#AE0059] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
