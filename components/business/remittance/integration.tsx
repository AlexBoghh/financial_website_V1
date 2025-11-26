"use client";

import { motion } from "framer-motion";
import { Code2, Plug, FileCode, Terminal as TerminalIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Terminal, TypingAnimation } from "@/components/ui/terminal";

export default function Integration() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                Powerful API Integration
              </h2>
              <p className="text-base md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Integrate our payment infrastructure directly into your systems. Build custom workflows, automate payments, and create seamless experiences for your users.
              </p>

              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#2d5f3f] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Code2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">RESTful API</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Simple, intuitive REST API with comprehensive documentation and code examples
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#2d5f3f] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Plug className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Webhooks</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Real-time notifications for payment status updates and account events
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#2d5f3f] rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileCode className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">SDKs & Libraries</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Official SDKs for Python, Node.js, PHP, Ruby, and more
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#2d5f3f] rounded-lg flex items-center justify-center flex-shrink-0">
                    <TerminalIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Sandbox Environment</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Test your integration thoroughly before going live with full API access
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button asChild className="bg-[#2d5f3f] hover:bg-[#1a4d2e] text-white text-sm md:text-base">
                  <Link href="/developers/api-reference">
                    View API Docs
                  </Link>
                </Button>
                <Button asChild className="bg-transparent border-2 border-[#2d5f3f] text-[#2d5f3f] hover:bg-[#2d5f3f] hover:text-white hover:border-[#2d5f3f] text-sm md:text-base">
                  <Link href="/developers/get-started">
                    Get Started
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Right: Code Example */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="hidden md:block"
            >
              <div className="h-[400px]">
                <Terminal className="max-w-full h-full bg-white border-gray-200 overflow-hidden">
                  <TypingAnimation className="text-gray-800 text-xs md:text-sm" duration={30}>
                    {"const payment = await usiMoney.payments.create({"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-4 text-xs md:text-sm" duration={30}>
                    {"  amount: 10000,"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-4 text-xs md:text-sm" duration={30}>
                    {"  currency: 'USD',"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-4 text-xs md:text-sm" duration={30}>
                    {"  recipient: {"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-8 text-xs md:text-sm" duration={30}>
                    {"    name: 'Acme Corp',"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-8 text-xs md:text-sm" duration={30}>
                    {"    account: '1234567890',"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-8 text-xs md:text-sm" duration={30}>
                    {"    country: 'GB'"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-4 text-xs md:text-sm" duration={30}>
                    {"  },"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 pl-4 text-xs md:text-sm" duration={30}>
                    {"  purpose: 'Invoice #12345'"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 text-xs md:text-sm" duration={30}>
                    {"});"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 text-xs md:text-sm" duration={30}>
                    {""}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 text-xs md:text-sm" duration={30}>
                    {"console.log(payment.status);"}
                  </TypingAnimation>
                  <TypingAnimation className="text-gray-800 text-xs md:text-sm" duration={30}>
                    {"console.log(payment.id);"}
                  </TypingAnimation>
                </Terminal>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
