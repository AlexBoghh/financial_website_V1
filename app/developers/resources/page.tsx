"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, BookOpen, Package, Terminal as TerminalIcon, Zap, Code2, FileCode, Star, Users, GitBranch } from "lucide-react";

const sdks = [
  {
    name: "Node.js SDK",
    description: "Official Node.js library for the USI FX API",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/nodedotjs.svg",
    color: "#339933",
    language: "JavaScript/TypeScript",
    version: "v2.1.0",
    downloads: "50K+",
    stars: "1.2K",
    installCommand: "npm install usifx-sdk",
    githubUrl: "https://github.com/usifx/node-sdk",
    docsUrl: "/developers/sdks/nodejs"
  },
  {
    name: "Python SDK",
    description: "Official Python library for seamless API integration",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/python.svg",
    color: "#3776AB",
    language: "Python",
    version: "v1.8.3",
    downloads: "35K+",
    stars: "890",
    installCommand: "pip install usifx",
    githubUrl: "https://github.com/usifx/python-sdk",
    docsUrl: "/developers/sdks/python"
  },
  {
    name: "PHP SDK",
    description: "Official PHP library with Laravel support",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/php.svg",
    color: "#777BB4",
    language: "PHP",
    version: "v1.5.2",
    downloads: "18K+",
    stars: "450",
    installCommand: "composer require usifx/sdk",
    githubUrl: "https://github.com/usifx/php-sdk",
    docsUrl: "/developers/sdks/php"
  },
  {
    name: "Ruby SDK",
    description: "Official Ruby gem for Rails applications",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/ruby.svg",
    color: "#CC342D",
    language: "Ruby",
    version: "v1.4.1",
    downloads: "12K+",
    stars: "320",
    installCommand: "gem install usifx",
    githubUrl: "https://github.com/usifx/ruby-sdk",
    docsUrl: "/developers/sdks/ruby"
  },
  {
    name: "Java SDK",
    description: "Official Java library for Spring Boot apps",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openjdk.svg",
    color: "#437291",
    language: "Java",
    version: "v1.6.0",
    downloads: "25K+",
    stars: "680",
    installCommand: "implementation 'com.usifx:sdk:1.6.0'",
    githubUrl: "https://github.com/usifx/java-sdk",
    docsUrl: "/developers/sdks/java"
  },
  {
    name: "Go SDK",
    description: "Official Go module for high-performance apps",
    logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/go.svg",
    color: "#00ADD8",
    language: "Go",
    version: "v1.3.4",
    downloads: "15K+",
    stars: "520",
    installCommand: "go get github.com/usifx/go-sdk",
    githubUrl: "https://github.com/usifx/go-sdk",
    docsUrl: "/developers/sdks/go"
  }
];

const tools = [
  {
    name: "API Playground",
    description: "Interactive environment to test API endpoints without writing code",
    icon: Zap,
    link: "/developers/playground",
    badge: "Beta"
  },
  {
    name: "CLI Tool",
    description: "Command-line interface for managing transfers and accounts",
    icon: TerminalIcon,
    link: "/developers/cli",
    badge: "New"
  },
  {
    name: "Postman Collection",
    description: "Ready-to-use Postman collection with all API endpoints",
    icon: Package,
    link: "/developers/postman",
    badge: null
  },
  {
    name: "Code Generator",
    description: "Generate boilerplate code for common integration patterns",
    icon: Code2,
    link: "/developers/generator",
    badge: null
  }
];

const codeExamples = [
  {
    title: "Transfer Money",
    language: "Node.js",
    description: "Complete example of creating an international transfer",
    githubUrl: "https://github.com/usifx/examples/tree/main/nodejs/transfer"
  },
  {
    title: "Webhook Handler",
    language: "Python",
    description: "Flask app handling webhook events securely",
    githubUrl: "https://github.com/usifx/examples/tree/main/python/webhooks"
  },
  {
    title: "Multi-Currency Wallet",
    language: "React",
    description: "Full-stack wallet application with Next.js",
    githubUrl: "https://github.com/usifx/examples/tree/main/react/wallet"
  },
  {
    title: "Batch Payments",
    language: "PHP",
    description: "Process multiple payments efficiently with Laravel",
    githubUrl: "https://github.com/usifx/examples/tree/main/php/batch"
  }
];

export default function ResourcesPage() {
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
              <span className="text-white font-medium">Resources</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Developer
              <br />
              <span className="text-white/90">Resources</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              SDKs, tools, and code examples to accelerate your integration.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* SDKs Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Official SDKs
              </h2>
              <p className="text-xl text-gray-600">
                Choose your preferred programming language and get started
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sdks.map((sdk, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 flex items-center justify-center">
                        <img
                          src={sdk.logoUrl}
                          alt={`${sdk.name} logo`}
                          className="w-10 h-10"
                          style={{ filter: `brightness(0) saturate(100%)` }}
                        />
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {sdk.stars}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">{sdk.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{sdk.description}</p>

                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Download className="w-3 h-3" />
                        {sdk.downloads}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                        {sdk.version}
                      </span>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-3 mb-4 border border-gray-200">
                      <code className="text-xs text-gray-800 font-mono break-all">
                        {sdk.installCommand}
                      </code>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={sdk.githubUrl}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </Link>
                      <Link
                        href={sdk.docsUrl}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#AE0059] hover:bg-[#8B0047] rounded-lg text-sm font-medium text-white transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        Docs
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Developer Tools */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Developer Tools
              </h2>
              <p className="text-xl text-gray-600">
                Powerful tools to streamline your development workflow
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {tools.map((tool, index) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={index}
                    href={tool.link}
                    className="group bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-[#AE0059]/10 transition-colors">
                        <Icon className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                      </div>
                      {tool.badge && (
                        <span className="px-3 py-1 bg-gradient-to-r from-[#AE0059] to-[#D84B7F] text-white text-xs font-bold rounded-full">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.name}</h3>
                    <p className="text-gray-600 mb-4">{tool.description}</p>
                    <div className="flex items-center text-[#AE0059] font-semibold">
                      Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Code Examples
              </h2>
              <p className="text-xl text-gray-600">
                Learn from real-world integration examples
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {codeExamples.map((example, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{example.title}</h3>
                      <span className="text-sm text-gray-500">{example.language}</span>
                    </div>
                    <FileCode className="w-6 h-6 text-gray-400 group-hover:text-[#AE0059] transition-colors" />
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{example.description}</p>
                  <a
                    href={example.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#AE0059] hover:underline font-medium"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="https://github.com/usifx/examples"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-semibold transition-colors"
              >
                <Github className="w-5 h-5" />
                View All Examples on GitHub
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Join Our Developer Community
              </h2>
              <p className="text-xl text-gray-600">
                Connect with thousands of developers building on USI FX
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mb-12">
              {[
                { icon: Users, value: "10K+", label: "Active Developers" },
                { icon: GitBranch, value: "50+", label: "Open Source Projects" },
                { icon: Github, value: "3.5K", label: "GitHub Stars" },
                { icon: Download, value: "150K+", label: "Monthly Downloads" }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-black text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Link
                href="/developers/community"
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <Users className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Community Forum</h3>
                <p className="text-sm text-gray-600 mb-3">Ask questions and share knowledge</p>
                <div className="text-sm text-[#AE0059] font-semibold">
                  Join Discussion →
                </div>
              </Link>

              <a
                href="https://github.com/usifx"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <Github className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">GitHub</h3>
                <p className="text-sm text-gray-600 mb-3">Contribute to open source projects</p>
                <div className="text-sm text-[#AE0059] font-semibold">
                  View Repositories →
                </div>
              </a>

              <Link
                href="/developers/blog"
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <BookOpen className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Developer Blog</h3>
                <p className="text-sm text-gray-600 mb-3">Technical articles and tutorials</p>
                <div className="text-sm text-[#AE0059] font-semibold">
                  Read Articles →
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Start Building Today
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Download your SDK, grab your API keys, and start building your integration.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/developers/get-started">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/developers/api-reference">
                  View API Docs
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
