"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Send, Users, Shield, Globe, CreditCard, BarChart3, CheckCircle, Copy, Zap, Code, Lock, Clock } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const guides = [
  {
    id: "transfers",
    title: "International Transfers",
    description: "Learn how to send money across borders",
    icon: Send,
    difficulty: "Beginner",
    time: "10 min"
  },
  {
    id: "multi-currency",
    title: "Multi-Currency Accounts",
    description: "Manage multiple currencies in one account",
    icon: Globe,
    difficulty: "Intermediate",
    time: "15 min"
  },
  {
    id: "kyc",
    title: "KYC Verification",
    description: "Implement know-your-customer workflows",
    icon: Shield,
    difficulty: "Intermediate",
    time: "20 min"
  },
  {
    id: "webhooks",
    title: "Webhooks & Events",
    description: "Handle real-time transaction events",
    icon: BarChart3,
    difficulty: "Advanced",
    time: "25 min"
  },
  {
    id: "batch-payments",
    title: "Batch Payments",
    description: "Process multiple payments efficiently",
    icon: CreditCard,
    difficulty: "Advanced",
    time: "30 min"
  },
  {
    id: "user-management",
    title: "User Management",
    description: "Create and manage end-user accounts",
    icon: Users,
    difficulty: "Beginner",
    time: "12 min"
  }
];

const transferSteps = [
  {
    title: "Initialize the Client",
    description: "Set up your API client with authentication",
    icon: Lock,
    code: `const USIFX = require('usifx-sdk');

const client = new USIFX({
  apiKey: process.env.USIFX_API_KEY,
  environment: 'sandbox'
});`
  },
  {
    title: "Create a Transfer",
    description: "Submit a transfer request with recipient details",
    icon: Send,
    code: `const transfer = await client.transfers.create({
  amount: 1000,
  sourceCurrency: 'USD',
  destinationCurrency: 'PHP',
  recipient: {
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    accountNumber: '1234567890',
    bankCode: 'BDO',
    country: 'PH'
  },
  reference: 'INV-001'
});`
  },
  {
    title: "Check Transfer Status",
    description: "Monitor the status of your transfer",
    icon: BarChart3,
    code: `const status = await client.transfers.get(transfer.id);

if (status.status === 'completed') {
  console.log('Transfer completed!');
  console.log('Exchange rate:', status.exchangeRate);
}`
  },
  {
    title: "Handle Errors",
    description: "Properly handle API errors and edge cases",
    icon: Shield,
    code: `try {
  const transfer = await client.transfers.create({
    // ... transfer details
  });
} catch (error) {
  if (error.code === 'INSUFFICIENT_BALANCE') {
    console.log('Not enough funds');
  } else if (error.code === 'INVALID_RECIPIENT') {
    console.log('Recipient details invalid');
  }
}`
  }
];

const features = [
  {
    icon: Zap,
    title: "Fast Integration",
    description: "Get up and running in minutes with our intuitive SDKs"
  },
  {
    icon: Code,
    title: "Code Examples",
    description: "Production-ready code snippets for every use case"
  },
  {
    icon: Shield,
    title: "Best Practices",
    description: "Learn security patterns and optimization techniques"
  },
  {
    icon: CheckCircle,
    title: "Step by Step",
    description: "Clear tutorials that guide you through each process"
  }
];

export default function GuidesPage() {
  const [selectedGuide, setSelectedGuide] = useState("transfers");
  const [activeStep, setActiveStep] = useState(0);
  const [copiedCode, setCopiedCode] = useState<number | null>(null);

  const copyToClipboard = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(index);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-32">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-12">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span>Developers</span>
              <span>/</span>
              <span className="text-white font-medium">Integration Guides</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Integration
              <br />
              <span className="text-white/90">Guides</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Step-by-step tutorials to help you integrate our payment platform into your application.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center p-4 md:p-0">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mx-auto mb-3 md:mb-4">
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">{feature.title}</h3>
                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Guides List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Integration Guides
              </h2>
              <p className="text-xl text-gray-600">
                Step-by-step tutorials for common integration patterns
              </p>
            </div>

            <div className="space-y-3">
              {guides.map((guide) => {
                const Icon = guide.icon;
                const isSelected = selectedGuide === guide.id;
                return (
                  <div
                    key={guide.id}
                    onClick={() => setSelectedGuide(guide.id)}
                    className={`group cursor-pointer p-4 md:p-5 rounded-lg border transition-all ${
                      isSelected
                        ? "border-[#AE0059] bg-gray-50"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {/* Mobile Layout */}
                    <div className="flex flex-col gap-3 md:hidden">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          isSelected ? "bg-[#AE0059]" : "bg-gray-100 group-hover:bg-gray-200"
                        }`}>
                          <Icon className={`w-5 h-5 ${isSelected ? "text-white" : "text-gray-600"}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">
                            {guide.title}
                          </h3>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {guide.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pl-13">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                            {guide.difficulty}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {guide.time}
                          </span>
                        </div>
                        <ArrowRight className={`w-4 h-4 transition-transform ${
                          isSelected ? "text-[#AE0059] translate-x-1" : "text-gray-400"
                        }`} />
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected ? "bg-[#AE0059]" : "bg-gray-100 group-hover:bg-gray-200"
                      }`}>
                        <Icon className={`w-5 h-5 ${isSelected ? "text-white" : "text-gray-600"}`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {guide.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {guide.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                          {guide.difficulty}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {guide.time}
                        </span>
                        <ArrowRight className={`w-5 h-5 transition-transform ${
                          isSelected ? "text-[#AE0059] translate-x-1" : "text-gray-400 group-hover:translate-x-1"
                        }`} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Tutorial Section */}
      {selectedGuide === "transfers" && (
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  International Transfers Tutorial
                </h2>
                <p className="text-xl text-gray-600">
                  Learn how to send money across borders in 4 simple steps
                </p>
              </div>

              {/* Step Tabs */}
              <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                {transferSteps.map((step, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      activeStep === index
                        ? "bg-[#AE0059] text-white"
                        : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">
                      {index + 1}
                    </span>
                    <span className="hidden sm:inline">{step.title}</span>
                  </button>
                ))}
              </div>

              {/* Active Step Content */}
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-lg border border-gray-200"
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-semibold text-gray-500">
                      Step {activeStep + 1} of {transferSteps.length}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {transferSteps[activeStep].title}
                  </h3>
                  <p className="text-gray-600">
                    {transferSteps[activeStep].description}
                  </p>
                </div>

                <div className="p-6">
                  <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
                      <span className="text-xs font-medium text-gray-600">index.js</span>
                      <button
                        onClick={() => copyToClipboard(transferSteps[activeStep].code, activeStep)}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      >
                        {copiedCode === activeStep ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-500" />
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-gray-800 text-sm leading-relaxed overflow-x-auto">
                      {transferSteps[activeStep].code}
                    </pre>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between mt-6">
                    <Button
                      onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                      disabled={activeStep === 0}
                      variant="outline"
                      className="disabled:opacity-50"
                    >
                      Previous
                    </Button>
                    {activeStep < transferSteps.length - 1 ? (
                      <Button
                        onClick={() => setActiveStep(activeStep + 1)}
                        className="bg-[#AE0059] hover:bg-[#8B0047] text-white"
                      >
                        Next Step
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    ) : (
                      <Button className="bg-green-600 hover:bg-green-700 text-white">
                        <CheckCircle className="mr-2 w-4 h-4" />
                        Complete
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Best Practices */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Best Practices
              </h2>
              <p className="text-xl text-gray-600">
                Follow these guidelines for a robust integration
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {[
                {
                  title: "Use Environment Variables",
                  description: "Never hardcode API keys in your source code. Use environment variables or secret management systems.",
                  icon: Shield
                },
                {
                  title: "Implement Idempotency",
                  description: "Use idempotency keys to safely retry failed requests without creating duplicate transfers.",
                  icon: CheckCircle
                },
                {
                  title: "Handle Webhooks",
                  description: "Set up webhook endpoints to receive real-time updates about transfer status changes.",
                  icon: BarChart3
                },
                {
                  title: "Test Thoroughly",
                  description: "Use our sandbox environment to test all scenarios including edge cases and failures.",
                  icon: Send
                }
              ].map((practice, index) => {
                const Icon = practice.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="group bg-white rounded-xl p-5 md:p-8 border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-3 md:gap-4">
                      <div className="w-11 h-11 md:w-12 md:h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#AE0059]/10 transition-colors">
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">{practice.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{practice.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What's Next?
              </h2>
              <p className="text-xl text-gray-600">
                Continue learning with these resources
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <Link href="/developers/api-reference" className="group bg-white rounded-xl p-5 md:p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300">
                <div className="flex md:block items-center gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-100 rounded-xl flex items-center justify-center md:mb-4 flex-shrink-0 group-hover:bg-[#AE0059]/10 transition-colors">
                    <BarChart3 className="w-6 h-6 md:w-7 md:h-7 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                  </div>
                  <div className="flex-1 md:flex-none">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">API Reference</h3>
                    <p className="text-sm md:text-base text-gray-600 mb-2 md:mb-4">Explore the complete API documentation</p>
                    <div className="flex items-center text-[#AE0059] font-semibold text-sm md:text-base">
                      Browse Docs <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>

              <Link href="/developers/resources" className="group bg-white rounded-xl p-5 md:p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300">
                <div className="flex md:block items-center gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-100 rounded-xl flex items-center justify-center md:mb-4 flex-shrink-0 group-hover:bg-[#AE0059]/10 transition-colors">
                    <CreditCard className="w-6 h-6 md:w-7 md:h-7 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                  </div>
                  <div className="flex-1 md:flex-none">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">SDKs & Libraries</h3>
                    <p className="text-sm md:text-base text-gray-600 mb-2 md:mb-4">Download client libraries for your stack</p>
                    <div className="flex items-center text-[#AE0059] font-semibold text-sm md:text-base">
                      Get SDKs <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>

              <Link href="/business/contact-sales" className="group bg-white rounded-xl p-5 md:p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300">
                <div className="flex md:block items-center gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-100 rounded-xl flex items-center justify-center md:mb-4 flex-shrink-0 group-hover:bg-[#AE0059]/10 transition-colors">
                    <Users className="w-6 h-6 md:w-7 md:h-7 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                  </div>
                  <div className="flex-1 md:flex-none">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">Get Support</h3>
                    <p className="text-sm md:text-base text-gray-600 mb-2 md:mb-4">Talk to our developer success team</p>
                    <div className="flex items-center text-[#AE0059] font-semibold text-sm md:text-base">
                      Contact Us <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
