"use client";

import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, Award, Users, TrendingUp } from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "FCA Regulated",
    description: "Fully authorized and regulated by the Financial Conduct Authority (FCA) in the UK.",
  },
  {
    icon: Lock,
    title: "Segregated Accounts",
    description: "Client funds are held in segregated accounts with tier-1 banking partners for maximum security.",
  },
  {
    icon: FileCheck,
    title: "Compliance & AML",
    description: "Rigorous KYC/AML procedures ensure full compliance with international financial regulations.",
  },
  {
    icon: Award,
    title: "Industry Recognition",
    description: "Award-winning FX provider trusted by thousands of businesses worldwide.",
  },
];

const stats = [
  {
    icon: Users,
    value: "10,000+",
    label: "Business Clients",
  },
  {
    icon: TrendingUp,
    value: "£5B+",
    label: "Annual FX Volume",
  },
  {
    icon: Award,
    value: "99.8%",
    label: "Client Satisfaction",
  },
];

const testimonials = [
  {
    quote: "GlobalPay's corporate FX service has saved us over £50,000 annually on currency exchanges. The dedicated account manager provides invaluable market insights.",
    author: "Sarah Mitchell",
    role: "CFO, Tech Solutions Ltd",
    company: "London, UK",
  },
  {
    quote: "Fast, reliable, and significantly better rates than our previous bank. The forward contract options have been game-changing for our budget planning.",
    author: "James Chen",
    role: "Finance Director",
    company: "Import/Export Corp",
  },
];

export default function TrustSection() {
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
            Trusted & Regulated
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Your business deserves a secure, compliant, and reliable FX partner.
            We're committed to the highest standards of financial security.
          </motion.p>
        </div>

        {/* Trust features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-2xl p-12 mb-20"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Icon className="w-8 h-8 text-white/80 mx-auto mb-4" />
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-lg">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-gray-900 text-center mb-12"
          >
            What Our Clients Say
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                {/* Quote icon */}
                <div className="text-[#2d5f3f] mb-4">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-sm text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Security badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-8 pt-12 border-t border-gray-200"
        >
          <div className="text-center">
            <div className="text-sm text-gray-500 mb-2">Regulated by</div>
            <div className="font-bold text-gray-900 text-lg">FCA (UK)</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500 mb-2">Compliant with</div>
            <div className="font-bold text-gray-900 text-lg">PSD2 & GDPR</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500 mb-2">Security</div>
            <div className="font-bold text-gray-900 text-lg">256-bit SSL</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500 mb-2">Certification</div>
            <div className="font-bold text-gray-900 text-lg">ISO 27001</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
