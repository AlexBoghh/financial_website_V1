"use client";

import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, Award, Users, TrendingUp } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

const statVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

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
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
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
            Trusted & Regulated
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Your business deserves a secure, compliant, and reliable FX partner.
            We're committed to the highest standards of financial security.
          </motion.p>
        </div>

        {/* Trust features grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 will-change-transform"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-lg flex items-center justify-center mb-3 md:mb-4">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-sm md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-2xl p-8 md:p-12 mb-12 md:mb-20"
        >
          <motion.div
            className="grid md:grid-cols-3 gap-6 md:gap-8 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={statVariants}
                >
                  <Icon className="w-6 h-6 md:w-8 md:h-8 text-white/80 mx-auto mb-3 md:mb-4" />
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1 md:mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-base md:text-lg">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Testimonials */}
        <div className="mb-8 md:mb-12">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 md:mb-12"
          >
            What Our Clients Say
          </motion.h3>

          <motion.div
            className="grid md:grid-cols-2 gap-4 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-white rounded-2xl p-5 md:p-8 shadow-sm border border-gray-100 will-change-transform"
              >
                {/* Quote icon */}
                <div className="text-[#2d5f3f] mb-3 md:mb-4">
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <p className="text-gray-700 leading-relaxed mb-4 md:mb-6 text-sm md:text-lg">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-full flex items-center justify-center text-white font-bold text-base md:text-lg mr-3 md:mr-4">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm md:text-base">{testimonial.author}</div>
                    <div className="text-xs md:text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs md:text-sm text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Security badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 md:pt-12 border-t border-gray-200"
        >
          <div className="text-center">
            <div className="text-xs md:text-sm text-gray-500 mb-1 md:mb-2">Regulated by</div>
            <div className="font-bold text-gray-900 text-sm md:text-lg">FCA (UK)</div>
          </div>
          <div className="text-center">
            <div className="text-xs md:text-sm text-gray-500 mb-1 md:mb-2">Compliant with</div>
            <div className="font-bold text-gray-900 text-sm md:text-lg">PSD2 & GDPR</div>
          </div>
          <div className="text-center">
            <div className="text-xs md:text-sm text-gray-500 mb-1 md:mb-2">Security</div>
            <div className="font-bold text-gray-900 text-sm md:text-lg">256-bit SSL</div>
          </div>
          <div className="text-center">
            <div className="text-xs md:text-sm text-gray-500 mb-1 md:mb-2">Certification</div>
            <div className="font-bold text-gray-900 text-sm md:text-lg">ISO 27001</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
