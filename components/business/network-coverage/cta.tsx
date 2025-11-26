"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle, Globe } from "lucide-react";
import Link from "next/link";
import { containerVariants, cardVariants } from "@/lib/animations";

export default function NetworkCoverageCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main CTA content */}
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 md:mb-6"
          >
            Ready to Expand Your Global Reach?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base md:text-xl text-white/90 leading-relaxed mb-6 md:mb-8"
          >
            Join thousands of businesses leveraging our global network to send payments
            to 120+ countries in 120+ currencies. Our team is ready to help you get started.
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
              Contact Sales Team
              <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="#explorer"
              className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 text-sm md:text-base"
            >
              <Globe className="mr-2 w-4 h-4 md:w-5 md:h-5" />
              Explore Coverage
            </Link>
          </motion.div>
        </div>

        {/* Contact options grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            variants={cardVariants}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 will-change-transform"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl flex items-center justify-center mb-3 md:mb-4">
              <Phone className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-2">Call Us</h3>
            <p className="text-sm md:text-base text-white/80 mb-3 md:mb-4">
              Speak with a network specialist
            </p>
            <a
              href="tel:+442012345678"
              className="text-white font-semibold hover:underline text-sm md:text-base"
            >
              +44 (0) 20 1234 5678
            </a>
            <div className="text-xs md:text-sm text-white/60 mt-2">Mon-Fri, 8am-6pm GMT</div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 will-change-transform"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl flex items-center justify-center mb-3 md:mb-4">
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-2">Live Chat</h3>
            <p className="text-sm md:text-base text-white/80 mb-3 md:mb-4">
              Instant support from our team
            </p>
            <button className="text-white font-semibold hover:underline text-sm md:text-base">
              Start Chat
            </button>
            <div className="text-xs md:text-sm text-white/60 mt-2">Average response: 2 min</div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 will-change-transform"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl flex items-center justify-center mb-3 md:mb-4">
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-2">Email Us</h3>
            <p className="text-sm md:text-base text-white/80 mb-3 md:mb-4">
              Detailed inquiries welcome
            </p>
            <a
              href="mailto:network@globalpay.com"
              className="text-white font-semibold hover:underline break-all text-sm md:text-base"
            >
              network@globalpay.com
            </a>
            <div className="text-xs md:text-sm text-white/60 mt-2">Response within 4 hours</div>
          </motion.div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mt-10 md:mt-16 pt-8 md:pt-12 border-t border-white/20"
        >
          <div className="flex items-center space-x-2 text-white/80">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>120+ countries</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>120+ currencies</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>24/7 support</span>
          </div>
          <div className="flex items-center space-x-2 text-white/80">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>FCA regulated</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
