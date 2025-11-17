"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, DollarSign, Users, Share2, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const categories = [
  { id: "all", name: "All Questions", icon: HelpCircle },
  { id: "earnings", name: "Earnings & Payments", icon: DollarSign },
  { id: "getting-started", name: "Getting Started", icon: Users },
  { id: "sharing", name: "Sharing & Tracking", icon: Share2 },
  { id: "program", name: "Program Details", icon: Shield }
];

const faqs = [
  {
    category: "earnings",
    question: "How much can I earn as an affiliate?",
    answer: "You earn £10 in credit for every referral who signs up and makes their first transfer of £10 or more. There's no limit to how many people you can refer, so your earning potential is unlimited."
  },
  {
    category: "earnings",
    question: "How do I get paid?",
    answer: "Credits are automatically added to your USI Money account as soon as your referral completes their qualifying transfer. You can use these credits for your own transfers."
  },
  {
    category: "getting-started",
    question: "Is there a cost to join the affiliate program?",
    answer: "No, it's completely free to join. There are no signup fees, monthly fees, or any other costs associated with being an affiliate."
  },
  {
    category: "sharing",
    question: "How do I share my referral code?",
    answer: "Once you're approved, you'll receive a unique referral code in your dashboard. You can share it via WhatsApp, email, social media, or any other channel you prefer."
  },
  {
    category: "program",
    question: "What counts as a qualifying transfer?",
    answer: "A qualifying transfer is when your referral completes their first international money transfer of £10 or more after registering with your referral code and verifying their account."
  },
  {
    category: "getting-started",
    question: "How long does it take to get approved?",
    answer: "We typically review applications within 24 hours. Once approved, you'll receive your unique referral code via email and it will be available in your dashboard."
  },
  {
    category: "sharing",
    question: "Can I track my referrals?",
    answer: "Yes! Your dashboard shows all your referrals, their status, and the credits you've earned. You can monitor your performance in real-time."
  },
  {
    category: "program",
    question: "Do my referrals get any benefits?",
    answer: "Yes, your referrals benefit from our competitive exchange rates, low fees, and fast transfers. They get access to all our services just like any other customer."
  },
  {
    category: "earnings",
    question: "How long are my credits valid?",
    answer: "Credits are valid for 12 months from the date they are issued. Make sure to use them within this period."
  },
  {
    category: "program",
    question: "Can I refer businesses?",
    answer: "This program is for individual referrals only. We have a separate affiliate program for business referrals with different commission structures."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredFaqs = activeCategory === "all"
    ? faqs
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Affiliate Program FAQs
          </h2>
          <p className="text-xl text-gray-600">
            Common questions about our affiliate program
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  setOpenIndex(null);
                }}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#AE0059]/30 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Have more questions?</p>
          <button className="px-6 py-3 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-xl font-semibold hover:shadow-xl transition-all">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
