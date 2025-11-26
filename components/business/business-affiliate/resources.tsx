"use client";

import { motion } from "framer-motion";
import { FileText, Code2, Presentation, BookOpen, Users2, Workflow } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const resources = [
  {
    icon: FileText,
    title: "Marketing Materials",
    description: "Ready-to-use brochures, case studies, and sales decks",
    items: ["PDF brochures", "Case studies", "Sales presentations", "Email templates"],
  },
  {
    icon: Code2,
    title: "API Documentation",
    description: "Complete technical documentation and integration guides",
    items: ["API reference", "Integration guides", "Code examples", "Webhooks setup"],
  },
  {
    icon: Presentation,
    title: "Co-Branded Assets",
    description: "Customized materials featuring your branding",
    items: ["Landing pages", "Branded banners", "Social media assets", "Demo videos"],
  },
  {
    icon: BookOpen,
    title: "Training Resources",
    description: "Comprehensive training for your team",
    items: ["Product training", "Sales enablement", "Webinar recordings", "Best practices"],
  },
  {
    icon: Users2,
    title: "Partner Community",
    description: "Connect with other partners and share insights",
    items: ["Partner portal", "Community forum", "Networking events", "Success stories"],
  },
  {
    icon: Workflow,
    title: "Onboarding Support",
    description: "Guided setup and implementation assistance",
    items: ["Dedicated onboarding", "Technical setup", "Go-to-market strategy", "Success planning"],
  },
];

export default function PartnerResources() {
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
            Partner Resources & Support
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Everything you need to succeed as a GlobalPay partner. Access comprehensive
            resources, tools, and dedicated support to drive growth.
          </motion.p>
        </div>

        {/* Resources grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-5 md:p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300 will-change-transform"
              >
                <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-4 md:mb-6">
                  <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                </div>

                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">
                  {resource.title}
                </h3>
                <p className="text-gray-600 mb-3 md:mb-4 text-xs md:text-sm">
                  {resource.description}
                </p>

                <ul className="space-y-2">
                  {resource.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-[#2d5f3f] rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="mt-10 md:mt-16 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-2xl p-6 md:p-8 text-center"
        >
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
            Need Custom Resources?
          </h3>
          <p className="text-sm md:text-base text-white/90 mb-4 md:mb-6 max-w-2xl mx-auto">
            Our partner team can create customized materials tailored to your specific
            market, industry, or client needs. Contact your partner manager to discuss.
          </p>
          <a
            href="#apply"
            className="inline-flex items-center justify-center px-5 md:px-6 py-2.5 md:py-3 bg-white text-[#2d5f3f] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 text-sm md:text-base"
          >
            Contact Partner Team
          </a>
        </motion.div>
      </div>
    </section>
  );
}
