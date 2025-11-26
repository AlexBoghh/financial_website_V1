"use client";

import { motion } from "framer-motion";
import { Apple, Smartphone } from "lucide-react";
import { containerVariants, cardVariants } from "@/lib/animations";

export default function DownloadOptions() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-10 md:mb-16">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6"
            >
              Get Started Today
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg md:text-xl text-gray-600 leading-relaxed"
            >
              Download the USI FX app on your preferred platform and start managing
              your international payments in minutes.
            </motion.p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 gap-4 md:gap-8 max-w-4xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* iOS */}
            <motion.div
              variants={cardVariants}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-5 md:p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300 text-center will-change-transform"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Apple className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">iOS</h3>
              <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">
                Download from the App Store for iPhone and iPad
              </p>

              <a
                href="/coming-soon"
                className="inline-flex items-center justify-center w-full px-4 md:px-6 py-3 md:py-4 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 group text-sm md:text-base"
              >
                <Apple className="mr-2 w-4 h-4 md:w-5 md:h-5" />
                Download on App Store
              </a>

              <div className="mt-4 md:mt-6 text-xs md:text-sm text-gray-500">
                Requires iOS 14.0 or later
              </div>
            </motion.div>

            {/* Android */}
            <motion.div
              variants={cardVariants}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-5 md:p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300 text-center will-change-transform"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Smartphone className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">Android</h3>
              <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">
                Get it on Google Play for Android devices
              </p>

              <a
                href="/coming-soon"
                className="inline-flex items-center justify-center w-full px-4 md:px-6 py-3 md:py-4 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 group text-sm md:text-base"
              >
                <Smartphone className="mr-2 w-4 h-4 md:w-5 md:h-5" />
                Get it on Google Play
              </a>

              <div className="mt-4 md:mt-6 text-xs md:text-sm text-gray-500">
                Requires Android 8.0 or later
              </div>
            </motion.div>

          </motion.div>

          {/* System requirements */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="mt-10 md:mt-16 bg-gray-50 rounded-2xl p-5 md:p-8 border border-gray-200"
          >
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 text-center">
              System Requirements
            </h3>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2 text-sm md:text-base">iOS Devices</h4>
                <ul className="text-xs md:text-sm text-gray-600 space-y-1">
                  <li>• iOS 14.0 or later</li>
                  <li>• iPhone 6S or newer</li>
                  <li>• iPad (5th generation) or newer</li>
                  <li>• 50 MB available storage</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2 text-sm md:text-base">Android Devices</h4>
                <ul className="text-xs md:text-sm text-gray-600 space-y-1">
                  <li>• Android 8.0 (Oreo) or later</li>
                  <li>• 2GB RAM minimum</li>
                  <li>• 50 MB available storage</li>
                  <li>• Google Play Services enabled</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
