"use client";

import { useState } from "react";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Send, Zap, Shield, Globe, DollarSign, Clock, CheckCircle, Building2, Users, CreditCard, Wallet, TrendingUp, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    icon: Globe,
    title: "200+ Countries",
    description: "Send payments to recipients worldwide"
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Same-day or instant payouts to most destinations"
  },
  {
    icon: Shield,
    title: "Secure & Compliant",
    description: "FCA regulated with full AML compliance"
  }
];

const benefits = [
  {
    icon: Send,
    title: "Global Mass Payouts",
    description: "Pay thousands of recipients in a single batch. Perfect for contractor payments, commissions, and supplier settlements.",
    points: [
      "Batch processing for efficiency",
      "Multiple currencies in one upload",
      "Scheduled recurring payments",
      "Real-time tracking & notifications"
    ]
  },
  {
    icon: DollarSign,
    title: "Competitive FX Rates",
    description: "Access wholesale exchange rates and minimize your international payment costs.",
    points: [
      "Mid-market rates available",
      "Lock rates in advance",
      "Transparent fee structure",
      "No hidden markups"
    ]
  },
  {
    icon: Clock,
    title: "Fast Settlement",
    description: "Get funds to your recipients quickly with multiple delivery speed options.",
    points: [
      "Instant transfers to many countries",
      "Same-day for most destinations",
      "1-3 days for bank transfers",
      "Real-time delivery tracking"
    ]
  },
  {
    icon: Shield,
    title: "Compliance Built-In",
    description: "Stay compliant with automated AML checks and regulatory reporting.",
    points: [
      "Automated sanctions screening",
      "Beneficiary verification",
      "Audit trails & reporting",
      "GDPR compliant data handling"
    ]
  }
];

const useCases = [
  {
    title: "Marketplaces & Platforms",
    description: "Pay sellers, creators, and service providers on your platform in their local currency",
    icon: Building2,
    stats: "100+ platforms trust us"
  },
  {
    title: "Gig Economy",
    description: "Fast, reliable payments to your global workforce of contractors and freelancers",
    icon: Users,
    stats: "1M+ workers paid"
  },
  {
    title: "E-commerce",
    description: "Settle with international suppliers and vendors efficiently at scale",
    icon: CreditCard,
    stats: "99.9% delivery rate"
  },
  {
    title: "Insurance & Finance",
    description: "Process claims, refunds, and disbursements with full compliance",
    icon: TrendingUp,
    stats: "Regulated infrastructure"
  }
];

const howItWorks = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    title: "Connect Your Systems",
    description: "Integrate via API or upload batch files. Our flexible options fit your existing workflows.",
    number: "01",
    isCTA: false
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
    title: "Add Recipients",
    description: "Add beneficiary details once. We verify and store them securely for future payments.",
    number: "02",
    isCTA: false
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    title: "Send Payments",
    description: "Initiate single or batch payouts with real-time FX rates and instant cost estimates.",
    number: "03",
    isCTA: false
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop",
    title: "Track & Report",
    description: "Monitor all payments in real-time with detailed status updates and comprehensive reporting.",
    number: "04",
    isCTA: false
  },
  {
    id: 5,
    url: "",
    title: "Ready to Scale Your Payouts?",
    description: "Join leading businesses that trust us with their global payments",
    number: "→",
    isCTA: true
  }
];

const payoutMethods = [
  { name: "Bank Transfer", description: "Direct to bank account", time: "1-3 days" },
  { name: "Instant Transfer", description: "Real-time to supported banks", time: "Minutes" },
  { name: "Mobile Wallet", description: "To mobile money accounts", time: "Instant" },
  { name: "Card Payout", description: "To Visa/Mastercard", time: "30 minutes" },
  { name: "Cash Pickup", description: "Collect at agent locations", time: "Same day" },
  { name: "Digital Wallet", description: "PayPal, Payoneer & more", time: "Instant" },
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
        <h3 className="text-2xl font-bold text-white mb-3">Ready to Scale Your Payouts?</h3>
        <p className="text-base text-white/90 mb-4">Join leading businesses that trust us</p>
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

export default function PayoutsPage() {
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
              <span className="text-white font-medium">Payouts</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Pay Anyone,
              <br />
              <span className="text-white/90">Anywhere</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-10">
              Send payments to recipients in 200+ countries. Fast, compliant, and cost-effective global payouts for businesses of all sizes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/business/contact-sales">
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
                Everything You Need for Global Payouts
              </h2>
              <p className="text-xl text-gray-600">
                Powerful features to streamline your international payments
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

      {/* Payout Methods */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Multiple Payout Methods
              </h2>
              <p className="text-xl text-gray-600">
                Deliver funds the way your recipients prefer
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {payoutMethods.map((method, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#AE0059] transition-colors">{method.name}</h3>
                    <span className="px-3 py-1 bg-[#AE0059]/10 rounded-full text-xs font-semibold text-[#AE0059]">
                      {method.time}
                    </span>
                  </div>
                  <p className="text-gray-600">{method.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Built for Every Industry
              </h2>
              <p className="text-xl text-gray-600">
                Trusted by businesses across sectors for their global payment needs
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
      <section className="py-16 md:py-32 bg-gray-50">
        <div className="container mx-auto px-2 md:px-6">
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-8 md:mb-16 px-4">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
              How It Works
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600">
              Simple, streamlined process to start sending global payments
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

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Transform Your Payouts?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Join thousands of businesses using our platform for fast, reliable global payments.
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
                  Calculate Costs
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
