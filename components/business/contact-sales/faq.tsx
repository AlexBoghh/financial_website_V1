"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How quickly can I get started?",
    answer: "Most businesses can be up and running within 48 hours. Once you submit your application, our team will review it and set up your account. You'll receive login credentials and can start making transfers immediately after verification.",
  },
  {
    question: "What are your fees?",
    answer: "Our pricing is transparent and competitive. We offer custom pricing based on your transaction volume and needs. Contact our sales team for a personalized quote. There are no hidden fees, and you'll always see the total cost before confirming a transfer.",
  },
  {
    question: "Do you offer volume discounts?",
    answer: "Yes! We offer preferential rates for high-volume businesses. The more you transfer, the better rates you get. Our tiered pricing structure ensures you always get the best possible exchange rates for your transfer volume.",
  },
  {
    question: "What currencies do you support?",
    answer: "We support over 50 currencies worldwide, including all major currencies (USD, EUR, GBP, JPY, AUD, CAD, CHF) and many emerging market currencies. If you need a specific currency, contact our team to confirm availability.",
  },
  {
    question: "Is my money safe?",
    answer: "Absolutely. We're FCA regulated and authorized as an Electronic Money Institution. Your funds are held in segregated accounts with tier-1 banks, and we use bank-level encryption to protect all transactions. We're also PCI DSS Level 1 certified.",
  },
  {
    question: "Can I integrate with my accounting software?",
    answer: "Yes, we offer API integrations and support popular accounting platforms like Xero, QuickBooks, and Sage. Our development team can help you set up seamless integrations to automate your payment workflows.",
  },
];

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-gray-600 leading-relaxed"
            >
              Quick answers to common questions about our business services
            </motion.p>
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:border-[#2d5f3f]/30 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-lg flex items-center justify-center">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-white" />
                    ) : (
                      <Plus className="w-5 h-5 text-white" />
                    )}
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-12 p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help. Get in touch and we'll answer all your questions.
            </p>
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
            >
              Contact Our Team
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
