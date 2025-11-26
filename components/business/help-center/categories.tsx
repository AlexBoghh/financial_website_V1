"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Shield,
  FileText,
  Settings,
  Users,
  Globe,
  Code,
  HeadphonesIcon
} from "lucide-react";

const categories = [
  {
    icon: CreditCard,
    title: "Payments & Transfers",
    description: "Learn how to send and receive payments",
    articleCount: 45,
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "Account security and regulatory info",
    articleCount: 32,
    color: "from-green-500 to-green-600",
  },
  {
    icon: FileText,
    title: "Account Management",
    description: "Managing your business account",
    articleCount: 38,
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Settings,
    title: "Platform Setup",
    description: "Getting started and configuration",
    articleCount: 28,
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Users,
    title: "Team & Permissions",
    description: "User roles and access control",
    articleCount: 24,
    color: "from-pink-500 to-pink-600",
  },
  {
    icon: Globe,
    title: "International Payments",
    description: "Cross-border transactions guide",
    articleCount: 52,
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: Code,
    title: "API & Integration",
    description: "Developer docs and API guides",
    articleCount: 67,
    color: "from-indigo-500 to-indigo-600",
  },
  {
    icon: HeadphonesIcon,
    title: "Support & Contact",
    description: "Get help from our team",
    articleCount: 18,
    color: "from-red-500 to-red-600",
  },
];

export default function HelpCategories() {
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
            Browse by Category
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Find answers organized by topic
          </motion.p>
        </div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.a
                key={index}
                href="/coming-soon"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#2d5f3f] transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {category.description}
                </p>
                <div className="text-sm text-[#2d5f3f] font-semibold">
                  {category.articleCount} articles →
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
