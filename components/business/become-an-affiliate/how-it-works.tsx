"use client";

import { motion } from "framer-motion";
import { UserPlus, Share2, DollarSign, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Sign Up Free",
    description: "Complete our simple application form. It takes just 5 minutes and there's no cost to join our affiliate program.",
  },
  {
    number: "02",
    icon: Share2,
    title: "Share Your Link",
    description: "Get your unique affiliate link and start promoting. Use our marketing materials or create your own content to reach your audience.",
  },
  {
    number: "03",
    icon: DollarSign,
    title: "Earn Commissions",
    description: "When businesses sign up through your link and make transactions, you earn commissions. It's that simple.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Get Paid Monthly",
    description: "Receive your earnings every month via bank transfer. Track your performance in real-time through your affiliate dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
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
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Start earning in four simple steps. Our streamlined process gets you up
            and running quickly so you can focus on growing your income.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#2d5f3f]/30 to-transparent -translate-x-8" />
                )}

                <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300 h-full">
                  {/* Number badge */}
                  <div className="text-6xl font-bold text-[#2d5f3f]/10 mb-4">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
