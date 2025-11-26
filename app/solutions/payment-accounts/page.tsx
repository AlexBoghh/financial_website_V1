"use client";

import { useState } from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wallet, Zap, Shield, Globe, DollarSign, Code, Lock, CreditCard, TrendingUp, Building2, Users, CheckCircle, Smartphone, BarChart3, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    icon: Globe,
    title: "30+ Currencies",
    description: "Support major global currencies in one account"
  },
  {
    icon: Zap,
    title: "Instant Exchange",
    description: "Real-time currency conversion at competitive rates"
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Regulated accounts with deposit protection"
  }
];

const useCases = [
  {
    icon: Building2,
    title: "Business Platforms",
    badge: "Enterprise",
    description: "Provide multi-currency accounts for your business customers"
  },
  {
    icon: Globe,
    title: "Marketplaces",
    badge: "Seller Accounts",
    description: "Enable sellers to receive and hold funds in multiple currencies"
  },
  {
    icon: Smartphone,
    title: "Digital Wallets",
    badge: "Multi-Currency",
    description: "Add currency accounts to your wallet application"
  },
  {
    icon: TrendingUp,
    title: "Investment Platforms",
    badge: "Global Trading",
    description: "Facilitate international investments with currency accounts"
  }
];

const howItWorks = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    title: "API Integration",
    description: "Integrate our account API with detailed documentation and sandbox testing environment.",
    number: "01",
    isCTA: false
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
    title: "Account Configuration",
    description: "Configure account types, currencies, and features based on your business model.",
    number: "02",
    isCTA: false
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop",
    title: "White-Label Setup",
    description: "Customize the account experience with your branding and user interface.",
    number: "03",
    isCTA: false
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    title: "Launch & Manage",
    description: "Go live and manage all accounts through our comprehensive dashboard and API.",
    number: "04",
    isCTA: false
  },
  {
    id: 5,
    url: "",
    title: "Ready to Offer Multi-Currency Accounts?",
    description: "Launch payment accounts for your users and unlock new revenue opportunities",
    number: "→",
    isCTA: true
  }
];

const platformFeatures = [
  {
    icon: Wallet,
    title: "Multi-Currency Wallets",
    description: "Hold and manage 30+ currencies in one account",
    features: [
      "Major fiat currencies",
      "Real-time balances",
      "Segregated accounts",
      "Sub-account support"
    ]
  },
  {
    icon: CreditCard,
    title: "Virtual & Physical IBANs",
    description: "Local account details for receiving payments",
    features: [
      "EUR IBAN accounts",
      "GBP sort codes",
      "USD routing numbers",
      "Local account details"
    ]
  },
  {
    icon: RefreshCw,
    title: "Currency Exchange",
    description: "Instant FX conversion between currencies",
    features: [
      "Real-time exchange rates",
      "Competitive spreads",
      "Instant conversion",
      "Rate lock options"
    ]
  },
  {
    icon: DollarSign,
    title: "Payments & Transfers",
    description: "Send and receive funds globally",
    features: [
      "International transfers",
      "Local payment rails",
      "Bulk payments",
      "Scheduled transfers"
    ]
  },
  {
    icon: Lock,
    title: "Compliance & Security",
    description: "Built-in KYC, AML, and fraud prevention",
    features: [
      "Automated KYC/AML",
      "Transaction monitoring",
      "Fraud detection",
      "Regulatory reporting"
    ]
  },
  {
    icon: BarChart3,
    title: "Reporting & Analytics",
    description: "Comprehensive account and transaction insights",
    features: [
      "Real-time dashboards",
      "Transaction reports",
      "Balance analytics",
      "Export capabilities"
    ]
  }
];

const benefits = [
  {
    icon: Clock,
    title: "Quick Launch",
    description: "Deploy multi-currency accounts in weeks with our ready infrastructure."
  },
  {
    icon: DollarSign,
    title: "Revenue Opportunity",
    description: "Generate revenue through FX spreads and account fees."
  },
  {
    icon: Users,
    title: "User Experience",
    description: "Provide seamless multi-currency experience to your users."
  },
  {
    icon: Code,
    title: "Full API Control",
    description: "Complete programmatic control over account operations."
  }
];

const currencies = [
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "HKD", name: "Hong Kong Dollar" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "INR", name: "Indian Rupee" },
  { code: "MXN", name: "Mexican Peso" },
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
        <h3 className="text-2xl font-bold text-white mb-3">Ready to Offer Multi-Currency Accounts?</h3>
        <p className="text-base text-white/90 mb-4">Launch payment accounts for your users and unlock new revenue opportunities</p>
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

export default function PaymentAccountsPage() {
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
              <span className="text-white font-medium">Payment Accounts</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Multi-Currency
              <br />
              <span className="text-white/90">Payment Accounts</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Offer your users the power to hold, exchange, and transfer funds across 30+ currencies with our white-label account infrastructure.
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

      {/* What are Payment Accounts Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Multi-Currency Account Infrastructure
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Enable your users to hold, manage, and exchange multiple currencies in one seamless account. Perfect for businesses, marketplaces, and platforms serving international customers.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  With virtual IBANs, local account details, and instant currency conversion - provide a complete global banking experience under your brand.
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

      {/* Who Uses Payment Accounts */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Who Uses Payment Accounts?
              </h2>
              <p className="text-xl text-gray-600">
                Powering multi-currency solutions across industries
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

      {/* Supported Currencies */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Supported Currencies
              </h2>
              <p className="text-xl text-gray-600">
                Major global currencies with more being added regularly
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {currencies.map((currency, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 text-center"
                >
                  <div className="text-2xl font-black text-gray-900 mb-1">{currency.code}</div>
                  <div className="text-sm text-gray-600">{currency.name}</div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-600">
                <strong className="text-gray-900">Plus 18+ more currencies.</strong>{" "}
                <Link href="/business/contact-sales" className="text-[#AE0059] hover:text-[#D84B7F] font-semibold hover:underline transition-colors">
                  Contact us
                </Link>{" "}
                for the complete list.
              </p>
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
              Launch multi-currency accounts in four simple steps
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
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Platform Features
              </h2>
              <p className="text-xl text-gray-600">
                Complete account infrastructure for your platform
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
              Ready to offer multi-currency accounts?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Launch payment accounts for your users and unlock new revenue opportunities.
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
