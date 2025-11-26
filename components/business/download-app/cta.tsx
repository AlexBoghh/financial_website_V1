"use client";

import { motion } from "framer-motion";
import { Apple, Smartphone } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

export default function AppCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] relative overflow-hidden">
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
              Start Managing Payments Smarter
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base md:text-xl text-white/90 leading-relaxed mb-6 md:mb-8"
            >
              Join hundreds of thousands of users who trust USI FX for their
              international money transfers. Download now and get started in minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center"
            >
              <a
                href="/coming-soon"
                className="inline-flex items-center justify-center px-5 md:px-8 py-3 md:py-4 bg-white text-[#2d5f3f] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <Apple className="mr-2 md:mr-3 w-5 h-5 md:w-6 md:h-6" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-base md:text-lg font-bold">App Store</div>
                </div>
              </a>

              <a
                href="/coming-soon"
                className="inline-flex items-center justify-center px-5 md:px-8 py-3 md:py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20"
              >
                <Smartphone className="mr-2 md:mr-3 w-5 h-5 md:w-6 md:h-6" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-base md:text-lg font-bold">Google Play</div>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Feature highlights */}
          <motion.div
            className="grid grid-cols-3 gap-3 md:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div
              variants={cardVariants}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20 text-center will-change-transform"
            >
              <div className="text-xl md:text-3xl font-bold text-white mb-1 md:mb-2">2 min</div>
              <p className="text-xs md:text-base text-white/80">Average setup time</p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20 text-center will-change-transform"
            >
              <div className="text-xl md:text-3xl font-bold text-white mb-1 md:mb-2">4.8/5</div>
              <p className="text-xs md:text-base text-white/80">App Store rating</p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20 text-center will-change-transform"
            >
              <div className="text-xl md:text-3xl font-bold text-white mb-1 md:mb-2">500K+</div>
              <p className="text-xs md:text-base text-white/80">Happy users</p>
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
            <div className="flex items-center space-x-2 text-white/80 text-sm md:text-base">
              <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Free to download</span>
            </div>
            <div className="flex items-center space-x-2 text-white/80 text-sm md:text-base">
              <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Bank-level security</span>
            </div>
            <div className="flex items-center space-x-2 text-white/80 text-sm md:text-base">
              <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>24/7 support</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
