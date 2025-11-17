"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Which delivery method is fastest?",
    answer: "Mobile wallet transfers are typically instant. Bank transfers can be instant to a few hours depending on the receiving bank. Cash pickup is usually available within minutes to a few hours."
  },
  {
    question: "Are there different fees for each delivery method?",
    answer: "Yes, fees can vary by delivery method and destination. Mobile wallets and bank transfers typically have lower fees than cash pickup. You'll see the exact fee before confirming your transfer."
  },
  {
    question: "Can I change the delivery method after sending?",
    answer: "Once a transfer is initiated, the delivery method cannot be changed. However, you can cancel and create a new transfer if it hasn't been processed yet."
  },
  {
    question: "What information do I need for each method?",
    answer: "Bank transfer requires recipient's bank account details. Cash pickup requires recipient's full name and a valid ID. Mobile wallet requires recipient's mobile number registered with their mobile money service."
  },
  {
    question: "Is there a limit on how much I can send?",
    answer: "Transfer limits vary by delivery method, destination country, and your verification level. Bank transfers typically have higher limits than cash pickup or mobile wallets."
  },
  {
    question: "How will my recipient know the money has arrived?",
    answer: "Recipients receive SMS and email notifications when funds are available. For cash pickup, they'll get a reference number to collect the money. Bank and mobile wallet transfers appear directly in their accounts."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our delivery methods.
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button className="px-6 py-3 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-xl font-semibold hover:shadow-lg transition-all">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
