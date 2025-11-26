"use client";

import { useState } from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Palette, Code, TrendingUp, Users, Globe, CheckCircle, Smartphone, Settings, Lock, Building2, Rocket, CreditCard, Target } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    icon: Palette,
    title: "Full Branding Control",
    description: "Customize every aspect with your brand identity"
  },
  {
    icon: Zap,
    title: "Quick Launch",
    description: "Go live in weeks, not months"
  },
  {
    icon: Shield,
    title: "Compliance Included",
    description: "Fully licensed and regulated infrastructure"
  }
];

const benefits = [
  {
    icon: Code,
    title: "Complete Customization",
    description: "White-label our platform with your branding, colors, and identity. Full control over the user experience.",
    points: [
      "Custom domain and branding",
      "Your logo and color scheme",
      "Branded mobile apps (iOS & Android)",
      "Custom email templates"
    ]
  },
  {
    icon: TrendingUp,
    title: "Revenue Opportunities",
    description: "Build a profitable business with flexible pricing models and revenue streams.",
    points: [
      "Set your own margins",
      "Multiple revenue models",
      "Transaction-based income",
      "Subscription options"
    ]
  },
  {
    icon: Users,
    title: "Customer Management",
    description: "Powerful tools to manage and grow your customer base effectively.",
    points: [
      "User management dashboard",
      "KYC/AML verification",
      "Customer support tools",
      "Analytics and reporting"
    ]
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description: "Access our worldwide network and payment infrastructure instantly.",
    points: [
      "200+ countries coverage",
      "120+ currencies supported",
      "Multiple payout methods",
      "Real-time exchange rates"
    ]
  }
];

const useCases = [
  {
    title: "Money Transfer Operators",
    description: "Launch your own branded money transfer service with our proven infrastructure and global network",
    icon: TrendingUp,
    stats: "500+ MTOs trust us"
  },
  {
    title: "Banks & Credit Unions",
    description: "Offer international transfers under your brand to enhance customer services and retention",
    icon: Building2,
    stats: "50+ Financial Institutions"
  },
  {
    title: "Fintech Startups",
    description: "Build your fintech product on our compliant, scalable platform and focus on growth",
    icon: Rocket,
    stats: "100+ Startups launched"
  },
  {
    title: "Payment Aggregators",
    description: "Add cross-border payments to your existing payment services seamlessly",
    icon: CreditCard,
    stats: "Global reach in days"
  }
];

const howItWorks = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    title: "Discovery & Planning",
    description: "We understand your business goals, target market, and customize the solution to perfectly fit your needs and compliance requirements.",
    number: "01",
    isCTA: false
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
    title: "Branding & Setup",
    description: "Apply your complete branding, configure platform settings, and set up your infrastructure with our technical team.",
    number: "02",
    isCTA: false
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop",
    title: "Integration & Testing",
    description: "Integrate with your systems, conduct thorough testing, and train your team on all platform features and operations.",
    number: "03",
    isCTA: false
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    title: "Launch & Support",
    description: "Go live with confidence backed by dedicated support, ongoing technical assistance, and continuous platform updates.",
    number: "04",
    isCTA: false
  },
  {
    id: 5,
    url: "",
    title: "Ready to Launch Your Platform?",
    description: "Join hundreds of businesses powering their payment solutions with our technology",
    number: "→",
    isCTA: true
  }
];

// Mobile Gallery - Vertical cards layout for mobile
function MobileGallery() {
  return (
    <div className="flex flex-col gap-6 px-4">
      {howItWorks.filter(s => !s.isCTA).map((item) => (
        <div
          key={item.id}
          className="rounded-2xl h-[280px] relative overflow-hidden bg-gray-100 shadow-lg"
        >
          <Image
            src={item.url}
            alt={item.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#AE0059]/20 to-[#FB9D0C]/20 z-[1]" />

          {/* Step Number Badge */}
          <div className="absolute top-4 left-4 w-12 h-12 rounded-full backdrop-blur-xl bg-white/20 border-2 border-white/40 flex items-center justify-center shadow-2xl z-10">
            <span className="font-bold text-white text-lg">{item.number}</span>
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/85 to-transparent z-[2]">
            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-white/90 leading-relaxed">{item.description}</p>
          </div>
        </div>
      ))}

      {/* CTA Card */}
      <div className="rounded-2xl h-[200px] relative overflow-hidden bg-gradient-to-br from-[#AE0059] to-[#D84B7F] shadow-lg flex flex-col items-center justify-center p-6 text-center">
        <h3 className="text-2xl font-bold text-white mb-3">Ready to Launch Your Platform?</h3>
        <p className="text-base text-white/90 mb-4">Join hundreds of businesses powering their solutions</p>
        <Link href="/business/contact-sales">
          <button className="px-6 py-3 bg-white text-[#AE0059] rounded-xl font-bold text-base hover:shadow-2xl transition-all">
            Contact Sales
          </button>
        </Link>
      </div>
    </div>
  );
}

function Gallery({ items, setIndex, index }: {
  items: typeof howItWorks;
  setIndex: (index: number) => void;
  index: number;
}) {
  return (
    <div className="w-full overflow-hidden pb-10 pt-8">
      <div className="flex md:gap-4 gap-3 justify-center items-center px-6">
        {items.map((item, i) => (
        <motion.div
          key={item.id}
          whileTap={{ scale: 0.98 }}
          className={`rounded-3xl ${
            index === i
              ? "xl:w-[500px] lg:w-[420px] md:w-[360px] w-[280px]"
              : "xl:w-[120px] lg:w-[100px] md:w-[80px] w-[60px]"
          } xl:h-[400px] lg:h-[360px] md:h-[320px] h-[280px] shrink-0 transition-[width] ease-in-out duration-300 cursor-pointer relative overflow-hidden ${
            item.isCTA ? "bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]" : "bg-gray-100"
          } shadow-lg hover:shadow-2xl`}
          onMouseEnter={() => setIndex(i)}
        >
          {/* Background Image for non-CTA cards */}
          {!item.isCTA && (
            <>
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 200px, (max-width: 1024px) 240px, 320px"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#AE0059]/20 to-[#FB9D0C]/20 z-[1]" />
            </>
          )}

          {/* CTA Content - Always visible */}
          {item.isCTA ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-[2]">
              {index === i ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-base md:text-lg text-white/95 mb-6 leading-relaxed">{item.description}</p>
                  <Link href="/business/contact-sales">
                    <button className="px-8 py-4 bg-white text-[#AE0059] rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all">
                      Contact Sales
                    </button>
                  </Link>
                </motion.div>
              ) : (
                <div className="text-white text-4xl font-bold">→</div>
              )}
            </div>
          ) : (
            <>
              {/* Step Number Badge - Glassmorphism */}
              <div className={`absolute ${
                index === i ? "top-6 left-6" : "top-6 left-1/2 -translate-x-1/2"
              } rounded-full flex items-center justify-center z-10 ${
                index === i ? "w-16 h-16" : "w-14 h-14"
              } transition-all duration-300 backdrop-blur-xl bg-white/20 border-2 border-white/40 shadow-2xl`}>
                <span className={`font-bold text-white ${
                  index === i ? "text-2xl" : "text-xl"
                } transition-all duration-300`}>{item.number}</span>
              </div>

              {/* Content - Only show on active */}
              {index === i && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/85 to-transparent z-[2]"
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-base md:text-lg text-white/95 leading-relaxed">{item.description}</p>
                </motion.div>
              )}
            </>
          )}
        </motion.div>
      ))}
      </div>
    </div>
  );
}

export default function WhitelabelPage() {
  const [activeStep, setActiveStep] = useState(0);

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
              <span>Solutions</span>
              <span>/</span>
              <span className="text-white font-medium">Whitelabel</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Your Brand,
              <br />
              <span className="text-white/90">Our Technology</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Launch your own branded money transfer platform in weeks. Fully compliant, customizable, and powered by our proven infrastructure.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Features Strip */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-xl text-gray-600">
                Complete whitelabel solution with all the tools and features
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {benefit.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#AE0059] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Who Uses Whitelabel Solutions
              </h2>
              <p className="text-xl text-gray-600">
                Trusted by businesses worldwide to power their payment platforms
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                return (
                  <div
                    key={index}
                    className="group bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{useCase.title}</h3>
                        <div className="inline-block px-3 py-1 bg-[#AE0059]/10 rounded-full">
                          <span className="text-xs font-semibold text-[#AE0059]">{useCase.stats}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{useCase.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-32 bg-white">
        <div className="container mx-auto px-2 md:px-6">
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-8 md:mb-16 px-4">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
              How It Works
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600">
              Simple, straightforward process to launch your platform
            </p>
          </div>

          {/* Mobile Gallery - Vertical layout */}
          <div className="md:hidden">
            <MobileGallery />
          </div>

          {/* Desktop Interactive Gallery */}
          <div className="hidden md:block">
            <Gallery items={howItWorks} index={activeStep} setIndex={setActiveStep} />
          </div>
        </div>
      </section>

      {/* Platform Features - Improved */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Complete Technology Stack
              </h2>
              <p className="text-xl text-gray-600">
                Everything your business needs in one powerful platform
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Smartphone className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mobile Applications</h3>
                <p className="text-gray-600 mb-4">Native iOS and Android apps with your complete branding</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>iOS & Android native apps</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>App Store & Play Store ready</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Web Platform</h3>
                <p className="text-gray-600 mb-4">Responsive web application for desktop and mobile browsers</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>Fully responsive design</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>Custom domain support</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Settings className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Admin Dashboard</h3>
                <p className="text-gray-600 mb-4">Powerful management and analytics dashboard</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>Real-time analytics</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>User management tools</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Lock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Security & Compliance</h3>
                <p className="text-gray-600 mb-4">Bank-grade security and regulatory compliance</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>KYC/AML built-in</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>Fraud prevention</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Global Network</h3>
                <p className="text-gray-600 mb-4">Access to worldwide payment infrastructure</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>120+ currencies</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>200+ countries</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Real-time Processing</h3>
                <p className="text-gray-600 mb-4">Fast, reliable transaction processing</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>Instant transfers</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                    <span>Live exchange rates</span>
                  </li>
                </ul>
              </div>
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
              Ready to Launch Your Platform?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Talk to our team about how we can help you build your branded payment platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/business/contact-sales">
                  Contact Sales
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/business/rate-calculator">
                  Get Pricing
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
