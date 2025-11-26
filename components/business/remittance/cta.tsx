"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BusinessRemittanceCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 md:mb-6">
            Ready to Transform Your Business Payments?
          </h2>
          <p className="text-base md:text-xl text-white/90 mb-8 md:mb-12 leading-relaxed">
            Join thousands of businesses that have streamlined their international payments with USI FX.
            Get started today or talk to our sales team for a custom solution.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-12 px-4 sm:px-0">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-white text-[#2d5f3f] hover:bg-gray-100 text-base md:text-lg px-6 md:px-8 py-3 md:py-6"
            >
              <Link href="/business/contact-sales">
                <Phone className="mr-2 w-4 h-4 md:w-5 md:h-5" />
                Talk to Sales
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 text-base md:text-lg px-6 md:px-8 py-3 md:py-6"
            >
              <Link href="/business/rate-calculator">
                Calculate Your Savings
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap justify-center gap-4 md:gap-8 text-white/90 text-sm md:text-base"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full" />
              <span>FCA Regulated</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full" />
              <span>Bank-level security</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full" />
              <span>No setup fees</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
