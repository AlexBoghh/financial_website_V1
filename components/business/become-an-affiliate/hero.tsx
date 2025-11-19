"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function BecomeAffiliateHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <ol className="flex items-center space-x-2 text-sm text-white/80">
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
            <li className="text-white font-medium">Become an Affiliate</li>
          </ol>
        </motion.nav>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Earn with Our Affiliate Program
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl text-white/90 mb-8 leading-relaxed"
            >
              Partner with GlobalPay and earn competitive commissions by referring businesses
              to our international payment solutions. Join our growing network of successful affiliates.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="#apply"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#2d5f3f] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="#benefits"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20"
              >
                Learn More
              </Link>
            </motion.div>
          </div>

          {/* Right stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="relative z-10"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
                <h3 className="text-2xl font-bold text-white">Earning Potential</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="text-5xl font-bold text-white mb-2">Up to 15%</div>
                  <div className="text-white/80">Commission per referral</div>
                </div>

                <div className="h-px bg-white/20" />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">Unlimited</div>
                    <div className="text-sm text-white/70">Referrals</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">Monthly</div>
                    <div className="text-sm text-white/70">Payouts</div>
                  </div>
                </div>

                <div className="h-px bg-white/20" />

                <div>
                  <div className="text-2xl font-bold text-white mb-1">£0</div>
                  <div className="text-sm text-white/70">Cost to join</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
