"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Info, Zap, Rocket, Crown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Launch",
    description: "Perfect for startups",
    setupFee: "$4,999",
    monthlyFee: "$499",
    features: [
      "Whitelabel web platform",
      "iOS & Android apps",
      "Basic customization",
      "50+ payout countries",
      "Email support",
      "Standard API access",
      "Basic compliance tools",
      "Transaction fee: 0.8%",
      "Setup time: 4-6 weeks"
    ],
    cta: "Get Started",
    ctaLink: "/business/contact-sales",
    popular: false,
    icon: Zap
  },
  {
    name: "Scale",
    description: "For growing platforms",
    setupFee: "$9,999",
    monthlyFee: "$999",
    features: [
      "Everything in Launch",
      "Full platform customization",
      "100+ payout countries",
      "Priority support",
      "Advanced API access",
      "Advanced compliance suite",
      "Custom branding",
      "Dedicated account manager",
      "Transaction fee: 0.5%",
      "Setup time: 6-8 weeks"
    ],
    cta: "Get Started",
    ctaLink: "/business/contact-sales",
    popular: true,
    icon: Rocket
  },
  {
    name: "Enterprise",
    description: "For established businesses",
    setupFee: "Custom",
    monthlyFee: "Custom",
    features: [
      "Everything in Scale",
      "200+ payout countries",
      "24/7 priority support",
      "Custom integrations",
      "White-glove compliance",
      "Multiple account managers",
      "SLA guarantees",
      "Volume-based pricing",
      "Custom transaction fees",
      "Expedited setup available"
    ],
    cta: "Contact Sales",
    ctaLink: "/business/contact-sales",
    popular: false,
    icon: Crown
  }
];

const includedFeatures = [
  {
    category: "Platform Features",
    items: [
      "Fully branded web platform",
      "Native iOS & Android apps",
      "Admin dashboard",
      "Customer portal",
      "KYC/AML verification",
      "Multi-language support"
    ]
  },
  {
    category: "Payment Capabilities",
    items: [
      "Bank transfers",
      "Cash pickup",
      "Mobile wallets",
      "Home delivery",
      "Card payments",
      "Instant transfers"
    ]
  },
  {
    category: "Technical Infrastructure",
    items: [
      "RESTful API",
      "Webhooks",
      "SDKs (iOS, Android, Web)",
      "Testing sandbox",
      "API documentation",
      "Developer support"
    ]
  },
  {
    category: "Business Tools",
    items: [
      "Real-time analytics",
      "Custom reporting",
      "Transaction monitoring",
      "Fraud detection",
      "Reconciliation tools",
      "Marketing materials"
    ]
  }
];

const additionalCosts = [
  {
    service: "Transaction Fees",
    launch: "0.8%",
    scale: "0.5%",
    enterprise: "Custom"
  },
  {
    service: "KYC Verification",
    launch: "$0.50/user",
    scale: "$0.30/user",
    enterprise: "Included"
  },
  {
    service: "SMS Notifications",
    launch: "$0.05/SMS",
    scale: "$0.03/SMS",
    enterprise: "$0.02/SMS"
  },
  {
    service: "Dedicated Support",
    launch: "Not available",
    scale: "Included",
    enterprise: "Included"
  },
  {
    service: "Custom Development",
    launch: "$150/hour",
    scale: "$125/hour",
    enterprise: "Custom quote"
  }
];

const faqs = [
  {
    question: "What's included in the setup fee?",
    answer: "The setup fee covers platform configuration, branding implementation, compliance setup, API integration, team training, and technical onboarding. It's a one-time fee that gets you up and running."
  },
  {
    question: "How long does implementation take?",
    answer: "Standard implementation takes 4-8 weeks depending on your plan and customization requirements. Enterprise clients can request expedited setup. We'll provide a detailed timeline during onboarding."
  },
  {
    question: "Can I customize the platform branding?",
    answer: "Yes! All plans include platform branding. Launch offers basic customization (colors, logo), Scale offers full customization, and Enterprise includes complete white-label solutions with custom features."
  },
  {
    question: "What are the ongoing transaction fees?",
    answer: "Transaction fees vary by plan: Launch (0.8%), Scale (0.5%), Enterprise (custom). Volume discounts are available. These fees cover payment processing, compliance, and network costs."
  },
  {
    question: "Do you provide compliance support?",
    answer: "Yes, all plans include compliance tools and support. We handle KYC/AML, regulatory reporting, and licensing requirements. Enterprise plans get white-glove compliance assistance."
  },
  {
    question: "Can I switch plans later?",
    answer: "Absolutely. You can upgrade anytime as your business grows. Downgrades are handled on a case-by-case basis. Contact your account manager to discuss plan changes."
  }
];

export default function WhitelabelsPricingPage() {
  const container = useRef(null);

  useGSAP(() => {
    // Plan cards - subtle fade up
    const planCards = gsap.utils.toArray(".plan-card");
    planCards.forEach((card: any) => {
      gsap.fromTo(card,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // Feature cards - simple fade
    const featureCards = gsap.utils.toArray(".feature-card");
    featureCards.forEach((card: any) => {
      gsap.fromTo(card,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // Comparison table - fade in
    const comparisonTable = document.querySelector(".comparison-table");
    if (comparisonTable) {
      gsap.fromTo(comparisonTable,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: comparisonTable,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // FAQ items - simple fade
    const faqItems = gsap.utils.toArray(".faq-item");
    faqItems.forEach((item: any, index: number) => {
      gsap.fromTo(item,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          delay: index * 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 92%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: container });

  useLayoutEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <main ref={container} className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-32">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-12">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span>Pricing</span>
              <span>/</span>
              <span className="text-white font-medium">Whitelabels</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Whitelabel
              <br />
              <span className="text-white/90">Platform Pricing</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Launch your own branded remittance platform in weeks, not years.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Pricing Plans */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Choose Your Whitelabel Plan
              </h2>
              <p className="text-xl text-gray-600">
                Complete platform solutions with full branding control
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <div
                    key={index}
                    className={`plan-card relative bg-white rounded-2xl border-2 p-8 transition-all opacity-0 ${
                      plan.popular
                        ? "border-[#AE0059] shadow-2xl scale-105"
                        : "border-gray-200 hover:border-[#AE0059] hover:shadow-lg"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="bg-gradient-to-r from-[#AE0059] to-[#D84B7F] text-white text-sm font-bold px-4 py-1 rounded-full">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-8">
                      <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-6 h-6 text-[#AE0059]" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {plan.name}
                      </h3>
                      <p className="text-gray-600 mb-6">
                        {plan.description}
                      </p>

                      <div className="mb-4 pb-4 border-b border-gray-200">
                        <p className="text-sm text-gray-500 mb-1">Setup Fee</p>
                        <div className="text-3xl font-black text-gray-900">
                          {plan.setupFee}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">one-time</p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-1">Monthly Fee</p>
                        <div className="text-3xl font-black text-gray-900">
                          {plan.monthlyFee}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">per month</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-[#AE0059] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      asChild
                      className={`w-full ${
                        plan.popular
                          ? "bg-gradient-to-r from-[#AE0059] to-[#D84B7F] hover:from-[#8A0047] hover:to-[#C43D6F] text-white"
                          : "bg-white border-2 border-gray-200 text-gray-900 hover:border-[#AE0059] hover:bg-gray-50"
                      }`}
                      size="lg"
                    >
                      <Link href={plan.ctaLink}>
                        {plan.cta}
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Link>
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What's Included
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to launch and scale your platform
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {includedFeatures.map((section, index) => (
                <div
                  key={index}
                  className="feature-card bg-white rounded-xl border border-gray-200 p-6 opacity-0"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    {section.category}
                  </h3>
                  <ul className="space-y-3">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#AE0059] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Costs */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Additional Costs & Services
              </h2>
              <p className="text-xl text-gray-600">
                Transparent pricing for all platform services
              </p>
            </div>

            {/* Mobile Layout - Stacked Cards */}
            <div className="comparison-table md:hidden space-y-4 opacity-0">
              {additionalCosts.map((cost, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-xl p-4"
                >
                  <h4 className="font-semibold text-gray-900 mb-3 pb-3 border-b border-gray-100">
                    {cost.service}
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Launch</span>
                      <span className="text-sm font-medium text-gray-900">{cost.launch}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Scale</span>
                      <span className="text-sm font-medium text-gray-900">{cost.scale}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Enterprise</span>
                      <span className="text-sm font-medium text-gray-900">{cost.enterprise}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Layout - Table */}
            <div className="comparison-table hidden md:block bg-white border border-gray-200 rounded-xl overflow-hidden opacity-0">
              {/* Header */}
              <div className="grid grid-cols-4 gap-4 p-6 bg-gray-50 border-b border-gray-200">
                <div className="font-semibold text-gray-900">Service</div>
                <div className="text-center font-semibold text-gray-900">Launch</div>
                <div className="text-center font-semibold text-gray-900">Scale</div>
                <div className="text-center font-semibold text-gray-900">Enterprise</div>
              </div>

              {/* Rows */}
              {additionalCosts.map((cost, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-4 gap-4 p-6 ${
                    idx !== additionalCosts.length - 1 ? "border-b border-gray-200" : ""
                  }`}
                >
                  <div className="text-gray-700 font-medium">{cost.service}</div>
                  <div className="text-center text-gray-700">{cost.launch}</div>
                  <div className="text-center text-gray-700">{cost.scale}</div>
                  <div className="text-center text-gray-700">{cost.enterprise}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Your Branded Platform
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to launch your money transfer business
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Web Platform */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-[#AE0059] hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#AE0059]/10 transition-colors">
                  <svg className="w-7 h-7 text-gray-700 group-hover:text-[#AE0059] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Web Platform</h3>
                <p className="text-gray-600 mb-6">Fully responsive website with your branding, ready to accept customers from day one.</p>
                <div className="pt-5 border-t border-gray-100">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Custom domain & SSL</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Your logo, colors & branding</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Mobile-optimized design</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Multi-language support</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Mobile Apps */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-[#AE0059] hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#AE0059]/10 transition-colors">
                  <svg className="w-7 h-7 text-gray-700 group-hover:text-[#AE0059] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mobile Apps</h3>
                <p className="text-gray-600 mb-6">Native iOS & Android apps published under your brand in both app stores.</p>
                <div className="pt-5 border-t border-gray-100">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>App Store & Play Store ready</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Push notifications</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Biometric authentication</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Offline functionality</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Admin Dashboard */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-[#AE0059] hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#AE0059]/10 transition-colors">
                  <svg className="w-7 h-7 text-gray-700 group-hover:text-[#AE0059] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Admin Dashboard</h3>
                <p className="text-gray-600 mb-6">Complete management interface to run your business operations efficiently.</p>
                <div className="pt-5 border-t border-gray-100">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>User & KYC management</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Transaction monitoring</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Real-time analytics</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-[#AE0059] flex-shrink-0" />
                      <span>Custom reporting tools</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about whitelabel pricing
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="faq-item bg-white rounded-xl border border-gray-200 p-6 opacity-0"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-start gap-3">
                    <Info className="w-5 h-5 text-[#AE0059] mt-1 flex-shrink-0" />
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 leading-relaxed pl-8">
                    {faq.answer}
                  </p>
                </div>
              ))}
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
              Ready to Launch Your Platform?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Schedule a demo to see our whitelabel solution in action and discuss your specific needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/business/contact-sales">
                  Schedule Demo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/solutions/whitelabel">
                  Learn More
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
