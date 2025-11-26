"use client";

import { motion } from "framer-motion";
import { FileText, ArrowRight, Clock } from "lucide-react";

const articles = [
  {
    title: "How to make your first international payment",
    category: "Getting Started",
    readTime: "5 min read",
    views: "12.5k views",
  },
  {
    title: "Understanding exchange rates and fees",
    category: "Payments",
    readTime: "8 min read",
    views: "9.8k views",
  },
  {
    title: "Setting up team members and permissions",
    category: "Account Management",
    readTime: "6 min read",
    views: "7.2k views",
  },
  {
    title: "API integration guide for developers",
    category: "Developer",
    readTime: "12 min read",
    views: "6.5k views",
  },
  {
    title: "How to verify your business account",
    category: "Security",
    readTime: "4 min read",
    views: "8.9k views",
  },
  {
    title: "Managing multiple currency accounts",
    category: "Accounts",
    readTime: "7 min read",
    views: "5.4k views",
  },
];

export default function PopularArticles() {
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
            Popular Articles
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Most read articles by business customers
          </motion.p>
        </div>

        {/* Articles list */}
        <div className="max-w-4xl mx-auto space-y-4">
          {articles.map((article, index) => (
            <motion.a
              key={index}
              href="/coming-soon"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group flex items-center gap-4 bg-white rounded-xl p-6 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <FileText className="w-6 h-6 text-white" />
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-[#2d5f3f] transition-colors">
                  {article.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-md text-xs font-medium">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                  <span>{article.views}</span>
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#2d5f3f] group-hover:translate-x-1 transition-all" />
            </motion.a>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="/coming-soon"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 group"
          >
            View All Articles
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
