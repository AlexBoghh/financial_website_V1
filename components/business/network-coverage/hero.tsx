"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import Link from "next/link";
import WorldMap from "@/components/ui/world-map";

export default function NetworkCoverageHero() {
  // Global network connections
  const connections = [
    { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 40.7128, lng: -74.0060 } },
    { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 35.6762, lng: 139.6503 } },
    { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 1.3521, lng: 103.8198 } },
    { start: { lat: 40.7128, lng: -74.0060 }, end: { lat: 35.6762, lng: 139.6503 } },
    { start: { lat: 1.3521, lng: 103.8198 }, end: { lat: 22.3193, lng: 114.1694 } },
    { start: { lat: 35.6762, lng: 139.6503 }, end: { lat: -33.8688, lng: 151.2093 } },
    { start: { lat: 40.7128, lng: -74.0060 }, end: { lat: -23.5505, lng: -46.6333 } },
    { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 55.7558, lng: 37.6173 } },
  ];

  return (
    <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      {/* World Map Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-full pointer-events-none z-0"
      >
        <div className="relative w-full h-full flex items-center justify-end">
          <div className="w-[70%] h-auto scale-110 opacity-30">
            <WorldMap dots={connections} lineColor="#FB9D0C" />
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-6 md:mb-8"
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
            <li className="text-white font-medium">Network Coverage</li>
          </ol>
        </motion.nav>

        <div className="max-w-4xl">
          <div className="relative z-10">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight"
            >
              Global Network Coverage
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-base md:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed max-w-2xl"
            >
              Connect and transact globally with our extensive network spanning 120+ countries and 120+ currencies.
              Whether you're sending funds to loved ones or managing international business payments, our robust
              infrastructure ensures reliable and secure transactions worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4"
            >
              <Link
                href="#explorer"
                className="inline-flex items-center justify-center px-5 md:px-8 py-3 md:py-4 bg-white text-[#2d5f3f] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl group text-sm md:text-base"
              >
                Explore Coverage
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/business/contact-sales"
                className="inline-flex items-center justify-center px-5 md:px-8 py-3 md:py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 text-sm md:text-base"
              >
                <Globe className="mr-2 w-4 h-4 md:w-5 md:h-5" />
                Contact Sales
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="mt-8 md:mt-12 grid grid-cols-3 gap-4 md:gap-6"
            >
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">120+</div>
                <div className="text-xs md:text-sm text-white/70">Countries</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">120+</div>
                <div className="text-xs md:text-sm text-white/70">Currencies</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">24/7</div>
                <div className="text-xs md:text-sm text-white/70">Support</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
