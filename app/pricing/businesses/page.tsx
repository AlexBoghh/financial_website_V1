"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Info, Building2, Users, TrendingUp } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Starter",
    description: "For small businesses",
    price: "$49",
    priceDetail: "per month",
    volume: "Up to $50K monthly volume",
    features: [
      "Send to 200+ countries",
      "Competitive FX rates",
      "Transfer fees from 0.4%",
      "Email & chat support",
      "API access (basic)",
      "Batch payments",
      "Multi-user access (up to 3)",
      "Basic reporting",
      "Compliance assistance"
    ],
    cta: "Start Free Trial",
    ctaLink: "/business/contact-sales",
    popular: false,
    icon: Building2
  },
  {
    name: "Growth",
    description: "For growing businesses",
    price: "$149",
    priceDetail: "per month",
    volume: "Up to $250K monthly volume",
    features: [
      "Everything in Starter",
      "Better FX rates",
      "Transfer fees from 0.25%",
      "Priority support",
      "Full API access",
      "Unlimited batch payments",
      "Multi-user access (up to 10)",
      "Advanced reporting & analytics",
      "Dedicated account manager",
      "Custom integrations",
      "White-glove onboarding"
    ],
    cta: "Start Free Trial",
    ctaLink: "/business/contact-sales",
    popular: true,
    icon: TrendingUp
  },
  {
    name: "Enterprise",
    description: "For large organizations",
    price: "Custom",
    priceDetail: "Contact sales",
    volume: "Unlimited monthly volume",
    features: [
      "Everything in Growth",
      "Custom FX rates",
      "Custom fee structure",
      "24/7 priority support",
      "Enterprise API access",
      "Advanced security features",
      "Unlimited users",
      "Custom reporting & BI",
      "Multiple account managers",
      "SLA guarantees",
      "Custom compliance solutions",
      "Volume-based pricing"
    ],
    cta: "Contact Sales",
    ctaLink: "/business/contact-sales",
    popular: false,
    icon: Users
  }
];

const features = [
  {
    category: "Payment Features",
    items: [
      "Global mass payouts",
      "Supplier payments",
      "Employee payroll",
      "Contractor payments",
      "Recurring transfers",
      "Scheduled payments"
    ]
  },
  {
    category: "Platform Integration",
    items: [
      "RESTful API",
      "Webhooks",
      "SDK libraries",
      "Testing sandbox",
      "Documentation",
      "Developer support"
    ]
  },
  {
    category: "Security & Compliance",
    items: [
      "PSD2 compliant",
      "GDPR compliant",
      "2FA authentication",
      "Role-based access",
      "Audit logs",
      "SOC 2 certified"
    ]
  },
  {
    category: "Reporting & Analytics",
    items: [
      "Real-time dashboards",
      "Transaction history",
      "Export to CSV/Excel",
      "Custom reports",
      "API analytics",
      "Reconciliation tools"
    ]
  }
];

const volumePricing = [
  {
    volume: "$0 - $50K",
    rate: "0.4% - 0.5%",
    description: "Standard rate for starter businesses"
  },
  {
    volume: "$50K - $250K",
    rate: "0.25% - 0.35%",
    description: "Reduced rate for growing volume"
  },
  {
    volume: "$250K - $1M",
    rate: "0.15% - 0.25%",
    description: "Competitive rate for high volume"
  },
  {
    volume: "$1M+",
    rate: "Custom",
    description: "Tailored pricing for enterprise volume"
  }
];

const faqs = [
  {
    question: "How is business pricing calculated?",
    answer: "Business pricing is based on your monthly transfer volume. The more you transfer, the better rates you receive. We also offer custom pricing for high-volume clients with specific needs."
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes, we offer a 30-day free trial on Starter and Growth plans. This gives you full access to test our platform and see if it's the right fit for your business."
  },
  {
    question: "Can I change plans later?",
    answer: "Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept bank transfers, corporate cards, and can set up direct debit for monthly subscriptions. Enterprise clients can arrange custom payment terms."
  },
  {
    question: "Do you offer volume discounts?",
    answer: "Yes, we offer tiered pricing based on monthly volume. The more you transfer, the lower your per-transaction fees. Contact our sales team to discuss custom volume pricing."
  },
  {
    question: "What's included in API access?",
    answer: "All business plans include API access. Starter gets basic API features, Growth gets full API access with higher rate limits, and Enterprise gets custom API solutions with dedicated support."
  }
];

export default function BusinessesPricingPage() {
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

    // Volume pricing - fade in
    const volumeCards = gsap.utils.toArray(".volume-card");
    volumeCards.forEach((card: any, index: number) => {
      gsap.fromTo(card,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          delay: index * 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            toggleActions: "play none none none"
          }
        }
      );
    });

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
              <span className="text-white font-medium">Businesses</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Business
              <br />
              <span className="text-white/90">Pricing Plans</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Scalable solutions for businesses of all sizes. Better rates as you grow.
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
                Choose Your Business Plan
              </h2>
              <p className="text-xl text-gray-600">
                30-day free trial • No credit card required • Cancel anytime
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
                      <p className="text-gray-600 mb-4">
                        {plan.description}
                      </p>
                      <div className="mb-2">
                        <span className="text-5xl font-black text-gray-900">
                          {plan.price}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">
                        {plan.priceDetail}
                      </p>
                      <div className="inline-block px-4 py-2 bg-gray-100 rounded-lg">
                        <p className="text-sm font-semibold text-gray-700">
                          {plan.volume}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-[#AE0059] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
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

      {/* Volume-Based Pricing */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Volume-Based Pricing
              </h2>
              <p className="text-xl text-gray-600">
                The more you transfer, the better your rates
              </p>
            </div>

            <div className="space-y-4">
              {volumePricing.map((tier, index) => (
                <div
                  key={index}
                  className="volume-card bg-white rounded-xl border border-gray-200 p-6 flex items-center justify-between hover:border-[#AE0059] hover:shadow-lg transition-all opacity-0"
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {tier.volume}
                    </h3>
                    <p className="text-gray-600">
                      {tier.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black text-[#AE0059]">
                      {tier.rate}
                    </div>
                    <p className="text-sm text-gray-500">transfer fee</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <p className="text-gray-600 mb-6">
                Need a custom quote for high-volume transfers?
              </p>
              <Button asChild size="lg" className="bg-gradient-to-r from-[#AE0059] to-[#D84B7F] hover:from-[#8A0047] hover:to-[#C43D6F] text-white">
                <Link href="/business/contact-sales">
                  Contact Sales Team
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What's Included
              </h2>
              <p className="text-xl text-gray-600">
                Enterprise-grade features for businesses of all sizes
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((section, index) => (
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

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about business pricing
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="faq-item bg-gray-50 rounded-xl border border-gray-200 p-6 opacity-0"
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
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Start your 30-day free trial today. No credit card required.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/business/contact-sales">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/business/contact-sales">
                  Schedule Demo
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
