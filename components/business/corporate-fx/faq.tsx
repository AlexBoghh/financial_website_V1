"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "What documents do I need to open a corporate FX account?",
        a: "You'll need: Certificate of Incorporation, proof of business address, details of directors/beneficial owners (passport/ID and proof of address), and recent bank statements. Our team will guide you through the entire process.",
      },
      {
        q: "How long does account approval take?",
        a: "Most corporate accounts are approved within 24-48 hours after submitting all required documentation. Complex corporate structures may take 3-5 business days. We'll keep you updated throughout the process.",
      },
    ],
  },
  {
    category: "Pricing & Rates",
    questions: [
      {
        q: "How are your FX rates determined?",
        a: "Our rates are based on live interbank rates plus a transparent margin. The margin decreases with larger transaction volumes. You'll always see the exact rate and all fees before confirming any transaction—no hidden charges.",
      },
      {
        q: "Are there any setup or monthly fees?",
        a: "No setup fees, no monthly minimums, and no account maintenance charges. You only pay when you make a transaction, with clear pricing on every exchange. Volume-based discounts are available for high-frequency traders.",
      },
      {
        q: "Can I negotiate better rates for high volumes?",
        a: "Absolutely. Businesses processing over £500K monthly can access preferential rates through our corporate pricing tier. Contact your account manager to discuss volume-based pricing.",
      },
    ],
  },
  {
    category: "Features & Services",
    questions: [
      {
        q: "What is a forward contract and how does it work?",
        a: "A forward contract locks in an exchange rate for a future date (up to 24 months ahead). This protects you from currency fluctuations. For example, if you need to pay a supplier €100,000 in 6 months, you can fix the GBP/EUR rate today.",
      },
      {
        q: "Do you offer spot FX and limit orders?",
        a: "Yes. Spot FX allows immediate execution at current market rates with same-day settlement. Limit orders automatically execute when your target rate is reached, perfect for taking advantage of favorable market movements.",
      },
      {
        q: "Can I hold multiple currencies in my account?",
        a: "Yes, our multi-currency accounts support 30+ currencies including EUR, USD, GBP, CHF, CAD, AUD, and more. Hold funds, receive payments, and pay suppliers all in their local currency without unnecessary conversions.",
      },
    ],
  },
  {
    category: "Security & Compliance",
    questions: [
      {
        q: "How is my money protected?",
        a: "Client funds are held in segregated accounts with tier-1 banks, completely separate from company operating funds. We're fully regulated by the FCA and comply with all UK and EU financial regulations.",
      },
      {
        q: "Are you regulated?",
        a: "Yes, we're authorized and regulated by the Financial Conduct Authority (FCA) in the UK. We also comply with PSD2, GDPR, and maintain ISO 27001 certification for information security.",
      },
    ],
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("Getting Started");
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const activeFAQ = faqs.find((faq) => faq.category === activeCategory);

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
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Got questions about corporate FX? We've got answers.
          </motion.p>
        </div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12"
        >
          {faqs.map((faq) => (
            <button
              key={faq.category}
              onClick={() => {
                setActiveCategory(faq.category);
                setOpenQuestion(null);
              }}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold text-sm md:text-base transition-all duration-300 ${
                activeCategory === faq.category
                  ? "bg-gradient-to-r from-[#2d5f3f] to-[#1a4d2e] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {faq.category}
            </button>
          ))}
        </motion.div>

        {/* FAQ items */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-3 md:space-y-4"
            >
              {activeFAQ?.questions.map((item, index) => {
                const isOpen = openQuestion === index;

                return (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:border-[#2d5f3f] transition-colors duration-300"
                  >
                    <button
                      onClick={() => setOpenQuestion(isOpen ? null : index)}
                      className="w-full px-4 md:px-6 py-4 md:py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors duration-200"
                    >
                      <span className="font-semibold text-gray-900 text-base md:text-lg pr-4 md:pr-8">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 md:w-6 md:h-6 text-gray-500 flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 md:px-6 pb-4 md:pb-5 text-sm md:text-base text-gray-600 leading-relaxed">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="text-center mt-10 md:mt-16"
        >
          <p className="text-base md:text-lg text-gray-700 mb-3 md:mb-4">
            Still have questions?
          </p>
          <a
            href="/business/contact-sales"
            className="inline-flex items-center text-[#2d5f3f] font-semibold hover:underline text-base md:text-lg"
          >
            Contact our sales team
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
