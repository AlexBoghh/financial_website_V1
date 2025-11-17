"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Send, Shield, DollarSign, Smartphone, Users } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const categories = [
  { id: "all", name: "All Questions", icon: HelpCircle },
  { id: "getting-started", name: "Getting Started", icon: Users },
  { id: "transfers", name: "Transfers & Payments", icon: Send },
  { id: "fees", name: "Fees & Rates", icon: DollarSign },
  { id: "security", name: "Security & Compliance", icon: Shield },
  { id: "support", name: "Support & App", icon: Smartphone }
];

const faqs = [
  {
    category: "getting-started",
    question: "What services do you offer?",
    answer: "We offer tailored payment solutions, foreign exchange/remittance services, cards & wallets and payment accounts for individuals and businesses."
  },
  {
    category: "getting-started",
    question: "Who can use your services?",
    answer: "Our services are available to both individuals and businesses who need to send or receive money internationally."
  },
  {
    category: "getting-started",
    question: "Do I need to open an account to use your services?",
    answer: "Yes, all users must create and verify an account before sending or receiving money. For support required outside of this - please contact us"
  },
  {
    category: "security",
    question: "What documents do I need to verify my account?",
    answer: "For an Individual Account - typically, we require a government-issued photo ID and proof of address. Additional documentation may be requested as needed. For Businesses - typically we require government-issued IDs and Proof of Residential Addresses for all directors/authorised persons as well as a copy of the Businesses Bank Statements"
  },
  {
    category: "transfers",
    question: "Which countries can I send money to?",
    answer: "We support transfers to over 200 of countries. Please check our supported countries list for specific destinations."
  },
  {
    category: "transfers",
    question: "What currencies do you support?",
    answer: "We support with 120+ currencies including USD, EUR, GBP, AUD, CAD, AED, SAR, PKR, INR"
  },
  {
    category: "transfers",
    question: "How do I send money abroad?",
    answer: "You can send money by logging into your account, selecting the destination, entering the recipient's details, and confirming the payment."
  },
  {
    category: "transfers",
    question: "How long does it take for the recipient to receive the money?",
    answer: "Transfer times vary by country and currency, with most transactions being able to credit instantly - all other transactions are completed within 1-3 business days."
  },
  {
    category: "transfers",
    question: "Can I track my transfer?",
    answer: "Yes, once your transfer is initiated, you'll receive a tracking number and real-time updates via email or SMS."
  },
  {
    category: "transfers",
    question: "What is the maximum amount I can send?",
    answer: "Limits vary depending on your account type (personal or business), the destination country, and regulatory requirements."
  },
  {
    category: "transfers",
    question: "Can I send money to a family member overseas?",
    answer: "Absolutely. Our platform is ideal for personal remittances, including family support, tuition payments, gifts etc."
  },
  {
    category: "transfers",
    question: "What if I entered the wrong recipient information?",
    answer: "Please contact our support team immediately. If the transfer hasn't been processed, we may be able to cancel or correct it."
  },
  {
    category: "transfers",
    question: "Do you support recurring transfers?",
    answer: "Yes, you can schedule regular transfers for rent, mortgage, or tuition payments."
  },
  {
    category: "transfers",
    question: "Can I pay using a credit or debit card?",
    answer: "We accept several payment methods including bank transfers, debit cards, and in some cases, credit cards."
  },
  {
    category: "transfers",
    question: "Can I cancel a transfer?",
    answer: "Transfers can be canceled if they haven't been completed. Once a transfer is processed, cancellations may not be possible."
  },
  {
    category: "fees",
    question: "What are your fees and exchange rates?",
    answer: "Our fees vary depending on the destination and amount. We offer competitive exchange rates with full transparency. A quote will be provided before you confirm your transaction."
  },
  {
    category: "fees",
    question: "Are there hidden charges?",
    answer: "No, we believe in full transparency. All fees are disclosed before you confirm a transfer."
  },
  {
    category: "fees",
    question: "Why is the exchange rate different from the one I see online?",
    answer: "Market exchange rates fluctuate constantly. We offer real-time rates based on interbank pricing, with a small margin applied."
  },
  {
    category: "security",
    question: "Is my money safe?",
    answer: "Yes, we are regulated by FCA and comply with all applicable laws to ensure the safety of your funds."
  },
  {
    category: "security",
    question: "How do you protect my data and transactions?",
    answer: "We use bank-level encryption and multi-factor authentication to ensure your information and funds are secure. We are FCA Regulated as well as PSD2 & GDPR Compliant"
  },
  {
    category: "security",
    question: "Are you regulated?",
    answer: "Yes, we are fully licensed and regulated by the FCA in compliance with local and international financial laws."
  },
  {
    category: "security",
    question: "What should I do if I suspect fraud or unauthorized activity?",
    answer: "Contact our support team immediately. We take fraud prevention seriously and will assist you right away."
  },
  {
    category: "support",
    question: "How can I contact customer service?",
    answer: "You can reach us via phone, email, WhatsApp Business or live chat. Visit our Contact Us page for full details."
  },
  {
    category: "support",
    question: "What are your customer support hours?",
    answer: "Our support team is available Monday to Saturday, 9AM - 17:30PM UK Time."
  },
  {
    category: "support",
    question: "Is there a mobile app?",
    answer: "Yes, our mobile app is available for iOS and Android, allowing you to send money and track transfers on the go."
  }
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFaqs = activeCategory === "all"
    ? faqs
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="w-8 h-8 text-[#AE0059]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our services.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setOpenIndex(null);
                  }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all ${
                    activeCategory === category.id
                      ? "bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{category.name}</span>
                </button>
              );
            })}
          </div>
          <div className="text-center mt-4 text-sm text-gray-600">
            Showing {filteredFaqs.length} question{filteredFaqs.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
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
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button className="px-6 py-3 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-xl font-semibold hover:shadow-xl transition-all">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
