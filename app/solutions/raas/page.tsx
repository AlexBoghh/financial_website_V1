"use client";

import { useState } from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Zap, Shield, Users, TrendingUp, Code, DollarSign, Lock, Network, Building2, Smartphone, CheckCircle, BarChart3, Boxes, GitBranch } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    icon: Globe,
    title: "Global Coverage",
    description: "Send to 200+ countries with multiple payout methods"
  },
  {
    icon: Zap,
    title: "Instant Transfers",
    description: "Real-time and same-day delivery options worldwide"
  },
  {
    icon: Shield,
    title: "Compliant & Secure",
    description: "Licensed infrastructure with built-in AML/KYC"
  }
];

const useCases = [
  {
    icon: Building2,
    title: "Money Transfer Operators",
    badge: "200+ MTOs",
    description: "Launch or scale your remittance business with our infrastructure"
  },
  {
    icon: Smartphone,
    title: "Digital Wallets",
    badge: "Mobile First",
    description: "Add cross-border transfers to your wallet application"
  },
  {
    icon: Globe,
    title: "Banks & Fintechs",
    badge: "Enterprise Grade",
    description: "Offer international transfers to your customer base"
  },
  {
    icon: Network,
    title: "Agent Networks",
    badge: "Cash Pickup",
    description: "Enable cash pickup and deposit through agent networks"
  }
];

const howItWorks = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop",
    title: "Integrate Our API",
    description: "Connect to our remittance API with comprehensive documentation and sandbox environment for testing.",
    number: "01",
    isCTA: false
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&h=600&fit=crop",
    title: "Configure Routes",
    description: "Select your target countries, currencies, and payout methods based on your market needs.",
    number: "02",
    isCTA: false
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop",
    title: "Brand Your Service",
    description: "Apply your branding, set your margins, and customize the user experience for your customers.",
    number: "03",
    isCTA: false
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop",
    title: "Go Live & Scale",
    description: "Launch your service and scale globally with our reliable infrastructure and 24/7 support.",
    number: "04",
    isCTA: false
  },
  {
    id: 5,
    url: "",
    title: "Ready to Launch Your Remittance Service?",
    description: "Get started with our RaaS platform and offer international money transfers to your customers",
    number: "→",
    isCTA: true
  }
];

const platformFeatures = [
  {
    icon: Globe,
    title: "Multi-Corridor Coverage",
    description: "Access to 200+ destination countries worldwide",
    features: [
      "Major remittance corridors",
      "Emerging markets coverage",
      "Local payment methods",
      "Multiple currencies"
    ]
  },
  {
    icon: Network,
    title: "Payout Methods",
    description: "Flexible delivery options for your customers",
    features: [
      "Bank account deposits",
      "Cash pickup locations",
      "Mobile wallet transfers",
      "Home delivery"
    ]
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description: "Wholesale rates with transparent pricing",
    features: [
      "Real-time FX rates",
      "Volume-based discounts",
      "Flexible margin controls",
      "No hidden fees"
    ]
  },
  {
    icon: Lock,
    title: "Compliance Suite",
    description: "Built-in regulatory and compliance tools",
    features: [
      "KYC/AML automation",
      "Sanctions screening",
      "Transaction monitoring",
      "Regulatory reporting"
    ]
  },
  {
    icon: Code,
    title: "Developer-Friendly API",
    description: "Modern RESTful API with webhooks",
    features: [
      "Complete API documentation",
      "SDKs for major languages",
      "Webhook notifications",
      "Sandbox environment"
    ]
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Real-time insights and reporting",
    features: [
      "Transaction analytics",
      "Settlement reports",
      "Customer insights",
      "Revenue tracking"
    ]
  }
];

const benefits = [
  {
    icon: Clock,
    title: "Fast Launch",
    description: "Go live in weeks with our ready-to-use infrastructure and compliance framework."
  },
  {
    icon: DollarSign,
    title: "Lower Costs",
    description: "Reduce operational costs by leveraging our existing banking and agent relationships."
  },
  {
    icon: GitBranch,
    title: "Flexible Integration",
    description: "Choose between full white-label or API integration based on your needs."
  },
  {
    icon: TrendingUp,
    title: "Scale Globally",
    description: "Expand to new corridors and markets without additional infrastructure investment."
  }
];

function Clock(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}

// Mobile Gallery - Vertical cards layout for mobile
function MobileGallery() {
  return (
    <div className="flex flex-col gap-6 px-4">
      {howItWorks.filter(s => !s.isCTA).map((item) => (
        <div key={item.id} className="rounded-2xl h-[280px] relative overflow-hidden bg-gray-100 shadow-lg">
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
        <h3 className="text-2xl font-bold text-white mb-3">Ready to Launch Your Remittance Service?</h3>
        <p className="text-base text-white/90 mb-4">Get started with our RaaS platform and offer international money transfers</p>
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

export default function RaaSPage() {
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
              <span className="text-white font-medium">Remittance as a Service</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Remittance as a Service
              <br />
              <span className="text-white/90">(RaaS)</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Launch your own money transfer service in weeks. White-label remittance infrastructure with global reach and compliance built-in.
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

      {/* What is RaaS Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  What is Remittance as a Service?
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Remittance as a Service (RaaS) enables businesses to offer international money transfers without building the infrastructure from scratch. Leverage our licensed network, banking relationships, and global payout capabilities.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Whether you're an MTO, fintech, bank, or digital wallet - RaaS provides everything you need to launch and scale a money transfer service quickly and compliantly.
                </p>
                <div className="flex gap-4">
                  <Button asChild size="lg" className="bg-gradient-to-br from-[#AE0059] to-[#D84B7F] text-white hover:opacity-90 font-bold">
                    <Link href="/business/contact-sales">
                      Contact Sales
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-2 border-gray-300 text-gray-900 hover:border-[#AE0059] hover:text-[#AE0059] font-bold">
                    <Link href="/developers/api-reference">
                      View API Docs
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Uses RaaS */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Who Uses RaaS?
              </h2>
              <p className="text-xl text-gray-600">
                Powering remittance services for diverse businesses
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-[#AE0059]/10 transition-colors">
                        <Icon className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                      </div>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                        {useCase.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{useCase.title}</h3>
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
              Launch your remittance service in four simple steps
            </p>
          </div>

          {/* Mobile Gallery */}
          <div className="md:hidden">
            <MobileGallery />
          </div>

          {/* Desktop Interactive Gallery */}
          <div className="hidden md:block">
            <Gallery items={howItWorks} index={activeStep} setIndex={setActiveStep} />
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Platform Features
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to run a global remittance business
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {platformFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.features.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#AE0059]" />
                          <span>{item}</span>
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

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to launch your remittance service?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Get started with our RaaS platform and offer international money transfers to your customers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/business/contact-sales">
                  Contact Sales
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/developers/api-reference">
                  View Documentation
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
