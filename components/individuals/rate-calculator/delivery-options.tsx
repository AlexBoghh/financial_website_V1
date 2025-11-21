"use client";

import { motion } from "framer-motion";
import { Building2, Banknote, Smartphone } from "lucide-react";

const deliveryOptions = [
  {
    icon: Building2,
    name: "Bank Deposit",
    description: "Send directly to recipient's bank account",
    time: "1-3 business days",
    features: ["Secure transfer", "Wide coverage", "Best for large amounts"],
  },
  {
    icon: Banknote,
    name: "Cash Pickup",
    description: "Recipient collects cash at any partner location",
    time: "5-30 minutes",
    features: ["Instant availability", "No bank account needed", "10,000+ locations"],
  },
  {
    icon: Smartphone,
    name: "Mobile Money",
    description: "Direct transfer to mobile wallet",
    time: "Instant",
    features: ["Real-time transfer", "Mobile-first", "24/7 availability"],
  },
];

export default function DeliveryOptions() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose How They Receive
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Multiple delivery options to suit every recipient's needs, from bank deposits to instant cash pickup.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {deliveryOptions.map((option, index) => (
            <motion.div
              key={option.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white border border-gray-200 p-8 hover:border-gray-300 transition-colors"
            >
              <div className="w-12 h-12 bg-gray-100 flex items-center justify-center mb-6">
                <option.icon className="w-6 h-6 text-gray-900" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{option.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{option.description}</p>

              <div className="text-xs font-medium text-gray-500 mb-6">
                {option.time}
              </div>

              <ul className="space-y-2">
                {option.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1 h-1 bg-gray-400 rounded-full mt-1.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
