"use client";

import { motion } from "framer-motion";
import { DollarSign, Zap, Users, Lock, Globe, TrendingDown } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const benefits = [
  {
    icon: DollarSign,
    title: "Competitive Exchange Rates",
    description: "Save up to 85% on international transfers compared to traditional banks. Our real-time rates and transparent pricing mean more money reaches your destination.",
    stats: "Average savings of £8,500 per £100K transferred",
  },
  {
    icon: Zap,
    title: "Lightning-Fast Transfers",
    description: "Send money globally in hours, not days. Our optimized payment rails ensure your funds reach recipients quickly, keeping your business moving at full speed.",
    stats: "85% of transfers arrive same-day",
  },
  {
    icon: Users,
    title: "Dedicated Account Management",
    description: "Every business gets a dedicated FX specialist who understands your needs. Get personalized rate quotes, market insights, and strategic guidance whenever you need it.",
    stats: "Average response time: 2 minutes",
  },
  {
    icon: Lock,
    title: "Bank-Grade Security",
    description: "Your funds are protected with FCA regulation, segregated client accounts, and enterprise-level encryption. We maintain the highest security standards in the industry.",
    stats: "£2B+ transferred securely",
  },
  {
    icon: Globe,
    title: "Global Network Coverage",
    description: "Send payments to 120+ countries in 120+ currencies. Our extensive network partnerships ensure reliable delivery wherever your business operates.",
    stats: "120+ countries, 120+ currencies",
  },
  {
    icon: TrendingDown,
    title: "No Hidden Fees",
    description: "What you see is what you pay. Zero setup fees, no monthly minimums, and transparent pricing on every transaction. We believe in honest, straightforward costs.",
    stats: "£0 setup fees, £0 monthly charges",
  },
];

export default function KeyBenefits() {
  return (
    <section id="benefits" className="py-24 bg-white">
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
            The USI FX Advantage
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Discover the powerful benefits that set us apart from traditional banks
            and other FX providers.
          </motion.p>
        </div>

        {/* Benefits grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300 will-change-transform"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#2d5f3f] transition-colors">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-4">
                  {benefit.description}
                </p>

                {/* Stats */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm font-semibold text-[#2d5f3f]">
                    {benefit.stats}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
