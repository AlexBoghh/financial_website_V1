"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import WorldMap from "@/components/ui/world-map";

export default function CorporateFXHero() {
  // Major financial connections (London as central hub)
  const connections = [
    {
      start: { lat: 51.5074, lng: -0.1278 },    // London
      end: { lat: 40.7128, lng: -74.0060 },      // New York
    },
    {
      start: { lat: 51.5074, lng: -0.1278 },    // London
      end: { lat: 35.6762, lng: 139.6503 },      // Tokyo
    },
    {
      start: { lat: 51.5074, lng: -0.1278 },    // London
      end: { lat: 1.3521, lng: 103.8198 },       // Singapore
    },
    {
      start: { lat: 40.7128, lng: -74.0060 },   // New York
      end: { lat: 35.6762, lng: 139.6503 },      // Tokyo
    },
    {
      start: { lat: 1.3521, lng: 103.8198 },    // Singapore
      end: { lat: 22.3193, lng: 114.1694 },      // Hong Kong
    },
    {
      start: { lat: 35.6762, lng: 139.6503 },   // Tokyo
      end: { lat: -33.8688, lng: 151.2093 },     // Sydney
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      {/* World Map - Behind everything */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-full pointer-events-none z-0"
      >
        <div className="relative w-full h-full flex items-center justify-end">
          <div className="w-[70%] h-auto scale-110 opacity-40">
            <WorldMap
              dots={connections}
              lineColor="#FB9D0C"
            />
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-0 relative z-10">
        {/* Breadcrumb - hidden on mobile */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 md:mb-8 hidden md:block"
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
            <li className="text-white font-medium">Corporate FX</li>
          </ol>
        </motion.nav>

        <div className="grid lg:grid-cols-1 gap-12 items-center max-w-4xl">
          {/* Left content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
                Corporate FX
                <span className="block text-white/90">Solutions</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base md:text-xl text-white/90 mb-6 md:mb-8 leading-relaxed"
            >
              <span className="hidden md:inline">
                Maximize your international business potential with enterprise-grade foreign exchange solutions.
                Access competitive rates across 120+ currency pairs, dedicated account management, and powerful
                risk management tools designed for corporate treasurers.
              </span>
              <span className="md:hidden">
                Enterprise-grade FX solutions with competitive rates across 120+ currency pairs and dedicated support.
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 px-2 sm:px-0"
            >
              <Link
                href="/business/contact-sales"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white text-[#2d5f3f] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl group whitespace-nowrap"
              >
                Contact Sales
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="#calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 whitespace-nowrap"
              >
                <TrendingUp className="mr-2 w-5 h-5" />
                Calculate Rates
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 md:mt-12 flex flex-wrap justify-start gap-6 md:gap-8"
            >
              <div className="text-center sm:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">120+</div>
                <div className="text-xs md:text-sm text-white/70">Currency Pairs</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">200+</div>
                <div className="text-xs md:text-sm text-white/70">Countries</div>
              </div>
              <div className="text-center sm:text-left">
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
