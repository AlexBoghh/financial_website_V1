"use client";

import { motion } from "framer-motion";
import { Download, Apple, Smartphone } from "lucide-react";
import Link from "next/link";
import { Iphone } from "@/components/ui/iphone";
import BusinessAppContent from "./business-app-content";

export default function DownloadAppHero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div>
            {/* Breadcrumbs */}
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-6 md:mb-8 flex"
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
                <li className="text-white font-medium">Download App</li>
              </ol>
            </motion.nav>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight"
            >
              Manage Your Global Payments{" "}
              <span className="text-[#FB9D0C]">On The Go</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-base md:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed max-w-2xl"
            >
              Send money internationally, manage beneficiaries, and track transactions
              from anywhere. Available on iOS and Android.
            </motion.p>

            {/* Download buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 md:mb-8"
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
                className="inline-flex items-center justify-center px-5 md:px-8 py-3 md:py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 group"
              >
                <Smartphone className="mr-2 md:mr-3 w-5 h-5 md:w-6 md:h-6" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-base md:text-lg font-bold">Google Play</div>
                </div>
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-wrap gap-4 md:gap-6 items-center text-white/80 text-sm md:text-base"
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>4.8/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 md:w-5 md:h-5" />
                <span>500K+ Downloads</span>
              </div>
            </motion.div>
          </div>

          {/* Right content - App preview mockup */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="relative hidden lg:flex lg:justify-end"
          >
            <div className="w-[360px]">
              <Iphone>
                <BusinessAppContent />
              </Iphone>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
