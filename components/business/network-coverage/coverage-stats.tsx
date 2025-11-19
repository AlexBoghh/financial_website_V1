"use client";

import { motion } from "framer-motion";
import { Users, Building2, Globe, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Globe,
    number: "120+",
    label: "Countries",
    description: "Send and receive funds across a vast global network",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: TrendingUp,
    number: "120+",
    label: "Currencies",
    description: "Trade in all major and exotic currency pairs",
    color: "from-[#2d5f3f] to-[#1a4d2e]",
  },
  {
    icon: Users,
    number: "65+",
    label: "Personal Transfers",
    description: "Countries available for individual money transfers",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Building2,
    number: "120+",
    label: "Business Payouts",
    description: "Send international payments to your partners",
    color: "from-orange-500 to-orange-600",
  },
];

export default function CoverageStats() {
  return (
    <section className="py-24 bg-white">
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
            Coverage That Spans the Globe
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Our extensive network empowers you to connect and transact globally with ease.
            From personal transfers to business operations, we've got you covered.
          </motion.p>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300"
              >
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Number */}
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>

                {/* Label */}
                <div className="text-lg font-semibold text-gray-700 mb-3">
                  {stat.label}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {stat.description}
                </p>

                {/* Decorative element */}
                <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#2d5f3f]/5 to-[#1a4d2e]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600">
            Coverage availability may vary by region and service type.{" "}
            <a href="#explorer" className="text-[#2d5f3f] font-semibold hover:underline">
              Explore full details
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
