"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Zap, Book, CheckCircle, Key, FileCode, Rocket, Shield, Globe, Users, Terminal, Package, Activity, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const quickStartSteps = [
  {
    title: "Sign Up & Get API Keys",
    description: "Create your free developer account and get instant access to sandbox API keys",
    icon: Key
  },
  {
    title: "Install Your SDK",
    description: "Choose from 6+ languages and install with a single command",
    icon: Package
  },
  {
    title: "Make Your First API Call",
    description: "Send your first transfer in under 5 minutes with our quick start guide",
    icon: Zap
  },
  {
    title: "Go Live",
    description: "Test thoroughly in sandbox, then switch to production keys to go live",
    icon: Rocket
  }
];

const languages = [
  {
    name: "Node.js",
    command: "npm install usifx-sdk",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/nodedotjs.svg",
    color: "#339933",
    popular: true
  },
  {
    name: "Python",
    command: "pip install usifx",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/python.svg",
    color: "#3776AB",
    popular: true
  },
  {
    name: "PHP",
    command: "composer require usifx/sdk",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/php.svg",
    color: "#777BB4",
    popular: false
  },
  {
    name: "Ruby",
    command: "gem install usifx",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/ruby.svg",
    color: "#CC342D",
    popular: false
  },
  {
    name: "Java",
    command: "implementation 'com.usifx:sdk:1.6.0'",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openjdk.svg",
    color: "#007396",
    popular: false
  },
  {
    name: "Go",
    command: "go get github.com/usifx/go-sdk",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/go.svg",
    color: "#00ADD8",
    popular: false
  }
];

const features = [
  {
    icon: Rocket,
    title: "5-Minute Setup",
    description: "From signup to first API call in just 5 minutes"
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Enterprise-grade security built into every request"
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "Send money to 100+ countries worldwide"
  }
];

const useCases = [
  {
    title: "International Remittance",
    description: "Enable your users to send money to family and friends abroad",
    icon: Globe
  },
  {
    title: "Payroll & Payments",
    description: "Pay global contractors and employees in their local currency",
    icon: Users
  },
  {
    title: "Multi-Currency Wallets",
    description: "Build digital wallets with multiple currency support",
    icon: Package
  }
];

export default function GetStartedPage() {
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
              <span className="text-white font-medium">Get Started</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
                Start Building in
                <br />
                <span className="text-white/90">5 Minutes</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-10">
                Integrate global payments and remittance into your application with our powerful, developer-friendly API.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                  <Link href="https://dashboard.usifx.com/signup">
                    Get API Keys
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                  <Link href="/developers/guides">
                    View Guides
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Features Bar */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start Steps - Minimalist Design */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Quick Start Guide
              </h2>
              <p className="text-xl text-gray-600">
                Four simple steps to integrate our API
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {quickStartSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-6 p-6 rounded-xl border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#AE0059] to-[#D84B7F] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                    <div className="flex-shrink-0 text-3xl font-black text-gray-200">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Installation Section with Real Logos */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Choose Your Language
              </h2>
              <p className="text-xl text-gray-600">
                Official SDKs for all major programming languages
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {languages.map((lang, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-xl transition-all"
                >
                  {lang.popular && (
                    <div className="absolute -top-3 right-4 px-3 py-1 bg-gradient-to-r from-[#AE0059] to-[#D84B7F] text-white text-xs font-bold rounded-full">
                      Popular
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center">
                      <img
                        src={lang.logoUrl}
                        alt={`${lang.name} logo`}
                        className="w-full h-full"
                        style={{ filter: `invert(0)` }}
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{lang.name}</h3>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-[#AE0059] transition-all">
                    <code className="text-gray-800 font-mono text-xs break-all">
                      {lang.command}
                    </code>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Authentication Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Authentication
              </h2>
              <p className="text-xl text-gray-600">
                Secure your API requests with API keys
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {/* Test Mode */}
                <div className="border-l-4 border-green-500 pl-6">
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">Test Mode</h3>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">Sandbox</span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Use test API keys to develop and test your integration without making real transactions.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <code className="text-green-600 font-mono text-sm font-semibold">
                      sk_test_abc123xyz789...
                    </code>
                  </div>
                </div>

                {/* Production Mode */}
                <div className="border-l-4 border-[#AE0059] pl-6">
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">Production Mode</h3>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded">Live</span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Switch to production keys when you're ready to go live and process real payments.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <code className="text-orange-600 font-mono text-sm font-semibold">
                      sk_live_def456uvw012...
                    </code>
                  </div>
                </div>
              </div>

              {/* Security Note */}
              <div className="mt-8 p-4 border-l-4 border-gray-300 bg-gray-50">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Security Best Practice:</span> Never expose your API keys in client-side code or public repositories. Always use environment variables and keep your secret keys secure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* First API Call Example */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Your First API Call
              </h2>
              <p className="text-xl text-gray-600">
                Send money internationally with just a few lines of code
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-[#AE0059] hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between p-4 bg-gray-100 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/nodedotjs.svg"
                      alt="Node.js"
                      className="w-6 h-6"
                    />
                    <h3 className="text-lg font-bold text-gray-900">Node.js</h3>
                  </div>
                  <FileCode className="w-5 h-5 text-gray-400" />
                </div>
                <div className="p-6 bg-gray-50">
                  <pre className="text-gray-800 text-xs leading-relaxed overflow-x-auto">
{`const USIFX = require('usifx-sdk');

const client = new USIFX({
  apiKey: process.env.USIFX_API_KEY
});

const transfer = await client.transfers.create({
  amount: 100,
  currency: 'USD',
  destination: {
    country: 'PH',
    currency: 'PHP',
    accountNumber: '1234567890'
  }
});

console.log(transfer);`}
                  </pre>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-[#AE0059] hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between p-4 bg-gray-100 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/python.svg"
                      alt="Python"
                      className="w-6 h-6"
                    />
                    <h3 className="text-lg font-bold text-gray-900">Python</h3>
                  </div>
                  <FileCode className="w-5 h-5 text-gray-400" />
                </div>
                <div className="p-6 bg-gray-50">
                  <pre className="text-gray-800 text-xs leading-relaxed overflow-x-auto">
{`import usifx
import os

client = usifx.Client(
    api_key=os.environ['USIFX_API_KEY']
)

transfer = client.transfers.create(
    amount=100,
    currency='USD',
    destination={
        'country': 'PH',
        'currency': 'PHP',
        'account_number': '1234567890'
    }
)

print(transfer)`}
                  </pre>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Use Cases */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Popular Use Cases
              </h2>
              <p className="text-xl text-gray-600">
                See what you can build with our API
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                      <Icon className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{useCase.title}</h3>
                    <p className="text-gray-600">{useCase.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Developer Resources */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Developer Resources
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to build successfully
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href="/developers/guides" className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <Book className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Integration Guides</h3>
                <p className="text-sm text-gray-600">Step-by-step tutorials</p>
              </Link>

              <Link href="/developers/api-reference" className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <FileCode className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">API Reference</h3>
                <p className="text-sm text-gray-600">Complete documentation</p>
              </Link>

              <Link href="/developers/resources" className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <Code className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">SDKs & Tools</h3>
                <p className="text-sm text-gray-600">Libraries & utilities</p>
              </Link>

              <Link href="/developers/api-status" className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <Activity className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">API Status</h3>
                <p className="text-sm text-gray-600">System health</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Sign up now and get instant access to your API keys. Start building in minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="https://dashboard.usifx.com/signup">
                  Create Free Account
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/business/contact-sales">
                  Talk to Sales
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
