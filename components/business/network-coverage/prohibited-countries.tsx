"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

const prohibitedCountries = [
  "Afghanistan", "Belarus", "Burundi", "Central African Republic", "Congo (Democratic Republic)",
  "Cuba", "Gaza Strip", "Guinea", "Guinea-Bissau", "Haiti", "Iran", "Iraq", "Lebanon", "Libya",
  "Mali", "Myanmar", "Nicaragua", "North Korea", "Russian Federation", "Somalia", "South Sudan",
  "Syria", "Venezuela", "West Bank (Palestinian Territory)", "Yemen", "Zimbabwe"
];

export default function ProhibitedCountries() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-4 py-2 rounded-full mb-6"
          >
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-medium text-orange-700">Service Restrictions</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Prohibited Countries & Territories
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 leading-relaxed"
          >
            Due to international regulations and compliance requirements, we are unable to provide
            services to the following countries and territories. This list is subject to change
            based on regulatory updates.
          </motion.p>
        </div>

        {/* List of prohibited countries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-4xl mx-auto bg-gray-50 border border-gray-200 rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {prohibitedCountries.map((country, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.01 }}
                className="flex items-center gap-2 text-gray-700"
              >
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full flex-shrink-0" />
                <span className="text-sm">{country}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12 max-w-3xl mx-auto"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Have Questions?</h3>
            <p className="text-sm text-gray-600 mb-4">
              If you have questions about service availability in your region or need clarification
              on restricted territories, please contact our compliance team.
            </p>
            <a
              href="/business/contact-sales"
              className="inline-flex items-center text-[#2d5f3f] font-semibold hover:underline"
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
