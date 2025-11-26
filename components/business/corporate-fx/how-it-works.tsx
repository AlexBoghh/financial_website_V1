"use client";

import { motion } from "framer-motion";
import { UserPlus, FileCheck, LineChart, Send } from "lucide-react";

// Optimized animation variants
const stepVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Register Your Business Account",
    description: "Complete our quick online application with your business details. The process takes just 10 minutes, and we'll guide you through every step.",
    details: [
      "Simple online application form",
      "Business documentation upload",
      "Instant application confirmation",
    ],
  },
  {
    number: "02",
    icon: FileCheck,
    title: "Verify Your Business",
    description: "Our compliance team reviews your documents within 24 hours. We'll help you gather any additional information needed for approval.",
    details: [
      "Fast 24-hour verification process",
      "Dedicated compliance support",
      "Secure document handling",
    ],
  },
  {
    number: "03",
    icon: LineChart,
    title: "Get Your Competitive Quote",
    description: "Access real-time FX rates and receive personalized quotes from your account manager. Lock in rates or set limit orders to execute automatically.",
    details: [
      "Real-time market rates",
      "Personalized rate quotes",
      "Forward contract pricing",
    ],
  },
  {
    number: "04",
    icon: Send,
    title: "Execute Your Transfer",
    description: "Approve your transaction securely through our platform. Funds are processed same-day for major currency pairs, with full visibility throughout.",
    details: [
      "Same-day settlement available",
      "Multi-signature authorization",
      "Real-time transfer tracking",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
          >
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Get started with corporate FX in four simple steps. From registration
            to your first transfer, we make the process seamless and secure.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#2d5f3f] via-[#2d5f3f]/50 to-transparent transform -translate-x-1/2" />

          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  variants={stepVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className={`relative grid lg:grid-cols-2 gap-6 md:gap-8 items-center will-change-transform ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left/Right content based on index */}
                  <div className={isEven ? "lg:text-right lg:pr-16" : "lg:pl-16 lg:order-2"}>
                    <div className={`inline-block ${isEven ? "lg:float-right lg:clear-right" : ""}`}>
                      <div className="flex items-center gap-4 mb-3 md:mb-4">
                        <span className="text-5xl md:text-6xl font-bold text-[#2d5f3f]/20">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
                        {step.title}
                      </h3>

                      <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-4 md:mb-6">
                        {step.description}
                      </p>

                      <ul className={`space-y-3 ${isEven ? "lg:text-right" : ""}`}>
                        {step.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className={`flex items-center gap-3 ${
                              isEven ? "lg:justify-end" : ""
                            }`}
                          >
                            {!isEven && (
                              <svg
                                className="w-5 h-5 text-green-600 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                            <span className="text-gray-700">{detail}</span>
                            {isEven && (
                              <svg
                                className="w-5 h-5 text-green-600 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Center icon */}
                  <div className={`hidden lg:block absolute left-1/2 transform -translate-x-1/2 ${isEven ? "" : "lg:order-1"}`}>
                    <div className="w-20 h-20 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  {/* Mobile icon */}
                  <div className="lg:hidden w-16 h-16 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-full flex items-center justify-center shadow-lg mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className={`hidden lg:block ${isEven ? "lg:order-2" : ""}`} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="text-center mt-12 md:mt-20"
        >
          <div className="inline-flex items-center gap-2 md:gap-3 text-gray-700">
            <svg className="w-5 h-5 text-[#2d5f3f]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            <span className="text-base md:text-lg">Average setup time: <span className="font-semibold text-gray-900">Less than 48 hours</span></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
