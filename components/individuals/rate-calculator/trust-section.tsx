"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Eye, Award, Users, Globe } from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Your money and data are protected with 256-bit SSL encryption",
  },
  {
    icon: Lock,
    title: "FCA Regulated",
    description: "Fully licensed and regulated by the Financial Conduct Authority",
  },
  {
    icon: Eye,
    title: "100% Transparent",
    description: "No hidden fees, no surprises. See exactly what you pay upfront",
  },
  {
    icon: Award,
    title: "Trusted by Millions",
    description: "Over 5 million customers worldwide trust us with their money",
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Our dedicated team is always here to help you",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "Send to 200+ countries and territories worldwide",
  },
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Trust USI Money?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your security and peace of mind are our top priorities. Here's how we keep your money safe.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {trustFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8"
        >
          <div className="bg-white px-6 py-4 rounded-xl shadow-md">
            <div className="text-sm text-gray-600 mb-1">Rating</div>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl">★</span>
                ))}
              </div>
              <span className="text-gray-900 font-bold">4.8/5</span>
            </div>
          </div>

          <div className="bg-white px-6 py-4 rounded-xl shadow-md">
            <div className="text-sm text-gray-600 mb-1">Customers</div>
            <div className="text-2xl font-bold text-gray-900">5M+</div>
          </div>

          <div className="bg-white px-6 py-4 rounded-xl shadow-md">
            <div className="text-sm text-gray-600 mb-1">Transfers</div>
            <div className="text-2xl font-bold text-gray-900">$10B+</div>
          </div>

          <div className="bg-white px-6 py-4 rounded-xl shadow-md">
            <div className="text-sm text-gray-600 mb-1">Countries</div>
            <div className="text-2xl font-bold text-gray-900">200+</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
