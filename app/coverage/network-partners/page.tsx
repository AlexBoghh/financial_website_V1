import { Metadata } from "next";
import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Building2, Globe, Shield, Zap, CheckCircle, Network, TrendingUp, Lock } from "lucide-react";
import { DottedMap } from "@/components/ui/dotted-map";

export const metadata: Metadata = {
  title: "Our Global Network Partners | Trusted Payment Infrastructure | USI FX",
  description: "Partner with leading financial institutions worldwide to deliver fast, secure international money transfers across 200+ countries.",
  keywords: "payment partners, financial network, banking partners, global remittance network, payment infrastructure",
};

const features = [
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "All partners are licensed, regulated financial institutions"
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Instant and same-day transfer options available"
  },
  {
    icon: Network,
    title: "Global Reach",
    description: "Coverage across 200+ countries worldwide"
  }
];

const partnerTypes = [
  {
    icon: Building2,
    title: "Banking Partners",
    description: "Major banks and financial institutions worldwide providing secure transfer infrastructure.",
    benefits: [
      "Licensed and regulated institutions",
      "Bank-level security and compliance",
      "Deposit protection and insurance",
      "Competitive exchange rates"
    ]
  },
  {
    icon: Network,
    title: "Payment Networks",
    description: "Integrated global payment networks ensuring fast delivery and competitive pricing.",
    benefits: [
      "SWIFT and local payment rails",
      "Instant delivery options",
      "Real-time tracking",
      "Multi-currency support"
    ]
  },
  {
    icon: Globe,
    title: "Local Partners",
    description: "Regional partners providing local expertise and payment methods.",
    benefits: [
      "Local payment methods",
      "Cash pickup locations",
      "Mobile wallet integration",
      "Bank deposit options"
    ]
  },
  {
    icon: TrendingUp,
    title: "Technology Partners",
    description: "Cutting-edge fintech partners powering our platform infrastructure.",
    benefits: [
      "API integrations",
      "Real-time processing",
      "Fraud prevention",
      "Advanced analytics"
    ]
  }
];

const networkLogos = [
  { name: "SWIFT", description: "Global financial messaging" },
  { name: "Visa", description: "Card network" },
  { name: "Mastercard", description: "Payment solutions" },
  { name: "Western Union", description: "Money transfer" },
  { name: "MoneyGram", description: "Global transfers" },
  { name: "Ria", description: "International transfers" },
  { name: "WorldRemit", description: "Digital transfers" },
  { name: "Xoom", description: "PayPal service" },
];

export default function NetworkPartnersPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section with Dotted Map */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-32">
        <div className="absolute inset-0 opacity-20">
          <DottedMap />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-12">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span>Coverage</span>
              <span>/</span>
              <span className="text-white font-medium">Network Partners</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Our Global
              <br />
              <span className="text-white/90">Network Partners</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-12 max-w-3xl mx-auto">
              We collaborate with trusted financial institutions and payment networks worldwide to deliver fast, secure, and reliable international money transfers.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-black mb-2">500+</div>
                <div className="text-sm text-white/80">Banking Partners</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-black mb-2">200+</div>
                <div className="text-sm text-white/80">Countries Covered</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-black mb-2">10M+</div>
                <div className="text-sm text-white/80">Transfers</div>
              </div>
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

      {/* Partner Network Logos */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Trusted Partner Networks
              </h2>
              <p className="text-xl text-gray-600">
                Integrated with leading global payment networks
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {networkLogos.map((logo, index) => (
                <div
                  key={index}
                  className="group bg-white border border-gray-200 rounded-xl p-8 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#AE0059] transition-colors">
                      {logo.name}
                    </div>
                    <div className="text-sm text-gray-500">{logo.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Partner Categories
              </h2>
              <p className="text-xl text-gray-600">
                Diverse partnerships for comprehensive global coverage
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {partnerTypes.map((type, index) => {
                const Icon = type.icon;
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
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{type.title}</h3>
                        <p className="text-gray-600">{type.description}</p>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {type.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#AE0059] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{benefit}</span>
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

      {/* Why Our Network Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Why Our Network Stands Out
              </h2>
              <p className="text-xl text-gray-600">
                Built on trust, security, and global reach
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Regulated & Compliant</h3>
                <p className="text-gray-600 leading-relaxed">
                  All partners are fully licensed and comply with international financial regulations and AML standards.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Fast & Reliable</h3>
                <p className="text-gray-600 leading-relaxed">
                  Optimized routing through our network ensures the fastest delivery times and highest success rates.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Best Rates</h3>
                <p className="text-gray-600 leading-relaxed">
                  Competitive pricing through our extensive network partnerships and high transaction volumes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <DottedMap />
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to join our network?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Experience fast, secure transfers backed by our trusted global partner network.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/individuals/sign-up">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/business/contact-sales">
                  Contact Sales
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
