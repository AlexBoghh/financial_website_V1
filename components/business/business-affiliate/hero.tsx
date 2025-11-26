"use client";

import { motion } from "framer-motion";
import { ArrowRight, Building2, Users } from "lucide-react";
import Link from "next/link";

export default function BusinessAffiliateHero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-6 md:mb-8 flex justify-center"
        >
          <ol className="flex items-center space-x-2 text-xs md:text-sm text-white/80">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/business" className="hover:text-white transition-colors">
                Business
              </Link>
            </li>
            <li>/</li>
            <li className="text-white font-medium">Business Affiliate Program</li>
          </ol>
        </motion.nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full border border-white/20 mb-4 md:mb-6"
            >
              <Building2 className="w-4 h-4 text-white" />
              <span className="text-xs md:text-sm text-white font-medium">B2B Partnership Program</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
                Grow Your Business,{" "}
                <span className="text-[#FB9D0C]">Earn Revenue</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-base md:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed"
            >
              Partner with GlobalPay and unlock new revenue streams. Offer your clients
              best-in-class international payment solutions while earning competitive
              commissions and building long-term partnerships.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4"
            >
              <Link
                href="#apply"
                className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white text-[#2d5f3f] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl group text-sm md:text-base"
              >
                Become a Partner
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="#benefits"
                className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 text-sm md:text-base"
              >
                Explore Benefits
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-wrap gap-4 md:gap-6 items-center text-white/80 mt-6 md:mt-8 text-sm md:text-base"
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 md:w-5 md:h-5" />
                <span>200+ Partner Businesses</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>No upfront costs</span>
              </div>
            </motion.div>
          </div>

          {/* Right stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="relative z-10"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-8 border border-white/20">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6">Partnership Benefits</h3>

              <div className="space-y-4 md:space-y-6">
                <div>
                  <div className="text-3xl md:text-5xl font-bold text-white mb-1 md:mb-2">Up to 20%</div>
                  <div className="text-sm md:text-base text-white/80">Revenue share on referrals</div>
                </div>

                <div className="h-px bg-white/20" />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-white mb-1">Dedicated</div>
                    <div className="text-xs md:text-sm text-white/70">Partner Manager</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-white mb-1">Co-branded</div>
                    <div className="text-xs md:text-sm text-white/70">Materials</div>
                  </div>
                </div>

                <div className="h-px bg-white/20" />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-white mb-1">API</div>
                    <div className="text-xs md:text-sm text-white/70">Integration</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-white mb-1">24/7</div>
                    <div className="text-xs md:text-sm text-white/70">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
