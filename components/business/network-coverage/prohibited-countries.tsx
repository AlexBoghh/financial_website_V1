"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

// Optimized animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.02,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
};

const prohibitedCountries = [
  "Afghanistan", "Belarus", "Burundi", "Central African Republic", "Congo (Democratic Republic)",
  "Cuba", "Gaza Strip", "Guinea", "Guinea-Bissau", "Haiti", "Iran", "Iraq", "Lebanon", "Libya",
  "Mali", "Myanmar", "Nicaragua", "North Korea", "Russian Federation", "Somalia", "South Sudan",
  "Syria", "Venezuela", "West Bank (Palestinian Territory)", "Yemen", "Zimbabwe"
];

export default function ProhibitedCountries() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-3 md:px-4 py-2 rounded-full mb-4 md:mb-6"
          >
            <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-orange-600" />
            <span className="text-xs md:text-sm font-medium text-orange-700">Service Restrictions</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            Prohibited Countries & Territories
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base md:text-lg text-gray-600 leading-relaxed"
          >
            Due to international regulations and compliance requirements, we are unable to provide
            services to the following countries and territories. This list is subject to change
            based on regulatory updates.
          </motion.p>
        </div>

        {/* List of prohibited countries */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="max-w-4xl mx-auto bg-gray-50 border border-gray-200 rounded-2xl p-4 md:p-8"
        >
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {prohibitedCountries.map((country, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center gap-2 text-gray-700"
              >
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full flex-shrink-0" />
                <span className="text-xs md:text-sm">{country}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="text-center mt-8 md:mt-12 max-w-3xl mx-auto"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 md:p-6">
            <h3 className="font-semibold text-gray-900 mb-2 text-sm md:text-base">Have Questions?</h3>
            <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
              If you have questions about service availability in your region or need clarification
              on restricted territories, please contact our compliance team.
            </p>
            <a
              href="/business/contact-sales"
              className="inline-flex items-center text-[#2d5f3f] font-semibold hover:underline text-sm md:text-base"
            >
              Contact Compliance Team
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
