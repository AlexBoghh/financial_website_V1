"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { containerVariants, cardVariants } from "@/lib/animations";

export default function BusinessAffiliateCTA() {
  return (
    <section id="apply" className="py-16 md:py-24 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA content */}
          <div className="text-center mb-8 md:mb-12">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 md:mb-6"
            >
              Ready to Partner With Us?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base md:text-xl text-white/90 leading-relaxed mb-6 md:mb-8"
            >
              Join 200+ businesses growing their revenue through our partnership program.
              Let's build something great together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center"
            >
              <Link
                href="/business/contact-sales"
                className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white text-[#2d5f3f] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl group text-sm md:text-base"
              >
                Apply for Partnership
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="mailto:partners@globalpay.com"
                className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 text-sm md:text-base"
              >
                <Mail className="mr-2 w-4 h-4 md:w-5 md:h-5" />
                Email Partnership Team
              </a>
            </motion.div>
          </div>

          {/* Application process */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-8 border border-white/20"
          >
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6 text-center">Partnership Application Process</h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <div className="text-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
                  <span className="text-lg md:text-xl font-bold text-white">1</span>
                </div>
                <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm md:text-base">Apply</h4>
                <p className="text-xs md:text-sm text-white/80">Submit your partnership application</p>
              </div>

              <div className="text-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
                  <span className="text-lg md:text-xl font-bold text-white">2</span>
                </div>
                <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm md:text-base">Review</h4>
                <p className="text-xs md:text-sm text-white/80">We review within 2-3 business days</p>
              </div>

              <div className="text-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
                  <span className="text-lg md:text-xl font-bold text-white">3</span>
                </div>
                <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm md:text-base">Onboard</h4>
                <p className="text-xs md:text-sm text-white/80">Complete setup and training</p>
              </div>

              <div className="text-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
                  <span className="text-lg md:text-xl font-bold text-white">4</span>
                </div>
                <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm md:text-base">Launch</h4>
                <p className="text-xs md:text-sm text-white/80">Start referring and earning</p>
              </div>
            </div>
          </motion.div>

          {/* Contact options */}
          <motion.div
            className="grid md:grid-cols-2 gap-4 md:gap-6 mt-6 md:mt-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div
              variants={cardVariants}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white/20 will-change-transform"
            >
              <Phone className="w-5 h-5 md:w-6 md:h-6 text-white mb-2 md:mb-3" />
              <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm md:text-base">Call Our Partnership Team</h4>
              <p className="text-white/80 mb-2 md:mb-3 text-xs md:text-sm">Monday - Friday, 9am - 6pm GMT</p>
              <a href="tel:+442071234567" className="text-[#FB9D0C] font-semibold hover:underline text-sm md:text-base">
                +44 20 7123 4567
              </a>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white/20 will-change-transform"
            >
              <Mail className="w-5 h-5 md:w-6 md:h-6 text-white mb-2 md:mb-3" />
              <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm md:text-base">Email Us</h4>
              <p className="text-white/80 mb-2 md:mb-3 text-xs md:text-sm">We'll respond within 24 hours</p>
              <a href="mailto:partners@globalpay.com" className="text-[#FB9D0C] font-semibold hover:underline text-sm md:text-base">
                partners@globalpay.com
              </a>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mt-10 md:mt-12 pt-6 md:pt-8 border-t border-white/20"
          >
            <div className="flex items-center space-x-2 text-white/80">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No upfront costs</span>
            </div>
            <div className="flex items-center space-x-2 text-white/80">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Flexible terms</span>
            </div>
            <div className="flex items-center space-x-2 text-white/80">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Dedicated support</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
