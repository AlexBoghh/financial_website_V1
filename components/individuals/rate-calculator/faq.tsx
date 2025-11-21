"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How accurate are the rates shown in the calculator?",
    answer: "The rates shown are real-time mid-market rates fetched directly from our exchange rate API. These rates are updated every few minutes and are the same rates you'll get when you complete your transfer, guaranteed for 30 minutes after calculation.",
  },
  {
    question: "Are there any hidden fees?",
    answer: "No, we believe in complete transparency. All fees are clearly displayed in the calculator before you send money. What you see is what you pay - no surprises, no hidden charges.",
  },
  {
    question: "How long does it take for the money to arrive?",
    answer: "Delivery times vary by payment and delivery method. Bank deposits typically take 1-3 business days, cash pickup can be ready in 5-30 minutes, and mobile money transfers are usually instant. The calculator shows the estimated delivery time for your selected options.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept bank transfers (ACH/wire), debit and credit cards, mobile wallets (Apple Pay, Google Pay), and cash deposits. Each method has different fees and processing times, which are clearly shown in the calculator.",
  },
  {
    question: "Is there a minimum or maximum amount I can send?",
    answer: "The minimum send amount is typically $1 (or equivalent), though this may vary by destination country. Maximum amounts depend on your verification level and destination country regulations. Most verified customers can send up to $10,000 per transaction.",
  },
  {
    question: "Can I cancel or modify a transfer after it's sent?",
    answer: "Once a transfer has been processed and sent to the recipient, it cannot be cancelled or modified. However, if you catch it within the first few minutes and it hasn't been processed yet, contact our support team immediately and we'll do our best to help.",
  },
  {
    question: "Is my money safe with USI Money?",
    answer: "Yes, your money is completely safe. We use bank-grade 256-bit SSL encryption, are fully regulated by the FCA, and your funds are held in segregated accounts. We've successfully processed over $10 billion in transfers for 5+ million customers worldwide.",
  },
  {
    question: "Do I need to create an account to use the calculator?",
    answer: "No, you can use the rate calculator without creating an account. However, to actually send money, you'll need to sign up and verify your identity, which takes just a few minutes.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Got questions? We've got answers. Here are the most common questions about our rate calculator.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">{faq.question}</span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-[#AE0059]" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
