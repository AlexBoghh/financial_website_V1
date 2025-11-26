"use client";

import { motion } from "framer-motion";
import { Users, Building2, Globe, TrendingUp } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const stats = [
  {
    icon: Globe,
    number: "120+",
    label: "Countries",
    description: "Global network coverage",
  },
  {
    icon: TrendingUp,
    number: "120+",
    label: "Currencies",
    description: "Major and exotic pairs",
  },
  {
    icon: Users,
    number: "65+",
    label: "Personal Transfers",
    description: "Individual money transfers",
  },
  {
    icon: Building2,
    number: "120+",
    label: "Business Payouts",
    description: "International payments",
  },
];

export default function CoverageStats() {
  return (
    <section className="py-16 md:py-24 bg-white">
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
            Coverage That Spans the Globe
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Our extensive network empowers you to connect and transact globally with ease.
            From personal transfers to business operations, we've got you covered.
          </motion.p>
        </div>

        {/* Stats grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group relative bg-white rounded-2xl p-3 md:p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 will-change-transform overflow-hidden"
              >
                {/* Icon */}
                <div className="w-8 h-8 md:w-12 md:h-12 bg-gray-100 rounded-lg md:rounded-xl flex items-center justify-center mb-2 md:mb-4 group-hover:bg-gray-200 transition-colors duration-300">
                  <Icon className="w-4 h-4 md:w-6 md:h-6 text-gray-700" />
                </div>

                {/* Number */}
                <div className="text-xl md:text-3xl font-bold text-gray-900 mb-0.5 md:mb-1">
                  {stat.number}
                </div>

                {/* Label */}
                <div className="text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
                  {stat.label}
                </div>

                {/* Description - hidden on mobile */}
                <p className="hidden md:block text-sm text-gray-500 leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="text-center mt-8 md:mt-12"
        >
          <p className="text-sm md:text-base text-gray-600">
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
