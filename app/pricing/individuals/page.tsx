"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, X, Info } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Standard",
    description: "Perfect for occasional transfers",
    price: "Free",
    priceDetail: "No monthly fee",
    features: [
      "Send money to 200+ countries",
      "Real exchange rates",
      "Transfer fees from 0.5%",
      "Bank transfer payout",
      "Email support",
      "Standard processing (1-3 days)",
      "Mobile app access",
      "Transaction history"
    ],
    notIncluded: [
      "Priority support",
      "Instant transfers",
      "Dedicated account manager"
    ],
    cta: "Get Started",
    ctaLink: "/individuals",
    popular: false
  },
  {
    name: "Premium",
    description: "For frequent senders",
    price: "$9.99",
    priceDetail: "per month",
    features: [
      "Everything in Standard",
      "Transfer fees from 0.3%",
      "Instant transfers available",
      "Cash pickup payout",
      "Mobile wallet payout",
      "Priority email support",
      "Faster processing (same day)",
      "Rate alerts & notifications",
      "Multi-currency wallet",
      "No transfer limits"
    ],
    notIncluded: [
      "Dedicated account manager",
      "Phone support"
    ],
    cta: "Start Premium",
    ctaLink: "/individuals",
    popular: true
  },
  {
    name: "Business",
    description: "For high-volume users",
    price: "Custom",
    priceDetail: "Contact sales",
    features: [
      "Everything in Premium",
      "Custom exchange rates",
      "Dedicated account manager",
      "24/7 phone support",
      "API access",
      "Bulk transfers",
      "Priority processing",
      "Custom reporting",
      "Advanced security features",
      "Compliance assistance",
      "Volume discounts"
    ],
    notIncluded: [],
    cta: "Contact Sales",
    ctaLink: "/business/contact-sales",
    popular: false
  }
];

const comparisonFeatures = [
  {
    category: "Transfer Features",
    features: [
      { name: "Countries covered", standard: "200+", premium: "200+", business: "200+" },
      { name: "Transfer fee", standard: "From 0.5%", premium: "From 0.3%", business: "Custom" },
      { name: "Exchange rate", standard: "Real mid-market", premium: "Real mid-market", business: "Custom rates" },
      { name: "Transfer speed", standard: "1-3 days", premium: "Same day", business: "Priority" },
      { name: "Instant transfers", standard: false, premium: true, business: true },
      { name: "Transfer limits", standard: "$10,000/day", premium: "Unlimited", business: "Unlimited" }
    ]
  },
  {
    category: "Payout Methods",
    features: [
      { name: "Bank transfer", standard: true, premium: true, business: true },
      { name: "Cash pickup", standard: false, premium: true, business: true },
      { name: "Mobile wallet", standard: false, premium: true, business: true },
      { name: "Home delivery", standard: false, premium: true, business: true }
    ]
  },
  {
    category: "Support & Service",
    features: [
      { name: "Email support", standard: "Standard", premium: "Priority", business: "24/7 Priority" },
      { name: "Phone support", standard: false, premium: false, business: true },
      { name: "Live chat", standard: true, premium: true, business: true },
      { name: "Dedicated account manager", standard: false, premium: false, business: true }
    ]
  },
  {
    category: "Advanced Features",
    features: [
      { name: "Multi-currency wallet", standard: false, premium: true, business: true },
      { name: "Rate alerts", standard: false, premium: true, business: true },
      { name: "API access", standard: false, premium: false, business: true },
      { name: "Bulk transfers", standard: false, premium: false, business: true },
      { name: "Custom reporting", standard: false, premium: false, business: true }
    ]
  }
];

const faqs = [
  {
    question: "Are there any hidden fees?",
    answer: "No, we believe in complete transparency. The price you see is the price you pay. Our fees are clearly displayed before you confirm any transfer."
  },
  {
    question: "Can I cancel my Premium subscription anytime?",
    answer: "Yes, you can cancel your Premium subscription at any time. There are no cancellation fees, and you'll continue to have Premium access until the end of your billing period."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept bank transfers, debit cards, and credit cards. Premium subscriptions can be paid monthly via automatic billing."
  },
  {
    question: "How do instant transfers work?",
    answer: "Instant transfers are available on Premium and Business plans for select corridors. Money arrives in minutes instead of days, perfect for urgent transfers."
  },
  {
    question: "Do I get a better exchange rate with Premium?",
    answer: "All plans use the real mid-market exchange rate. Premium and Business plans benefit from lower transfer fees, meaning you save more on each transaction."
  },
  {
    question: "What's included in the Business plan?",
    answer: "The Business plan is customized for your needs. Contact our sales team to discuss volume discounts, custom rates, API access, and dedicated support options."
  }
];

export default function IndividualsPricingPage() {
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
              <span className="text-white font-medium">Individuals</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Simple,
              <br />
              <span className="text-white/90">Transparent Pricing</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Choose the plan that fits your transfer needs. No hidden fees, ever.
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
                Choose Your Plan
              </h2>
              <p className="text-xl text-gray-600">
                Start for free, upgrade when you need more
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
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
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {plan.description}
                    </p>
                    <div className="mb-2">
                      <span className="text-5xl font-black text-gray-900">
                        {plan.price}
                      </span>
                    </div>
                    <p className="text-gray-600">
                      {plan.priceDetail}
                    </p>
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#AE0059] mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                    {plan.notIncluded.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 opacity-40">
                        <X className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-500">{feature}</span>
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
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Comparison Table */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 md:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Compare Plans in Detail
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                See exactly what's included in each plan
              </p>
            </div>

            {/* Mobile Comparison - Card Layout */}
            <div className="comparison-table md:hidden opacity-0">
              {comparisonFeatures.map((section, sectionIdx) => (
                <div key={sectionIdx} className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 px-2">
                    {section.category}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {section.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                      >
                        {/* Feature Name Header */}
                        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                          <h4 className="font-semibold text-gray-900 text-sm">{feature.name}</h4>
                        </div>

                        {/* Plan Values */}
                        <div className="divide-y divide-gray-100">
                          {/* Standard */}
                          <div className="flex items-center justify-between px-4 py-3">
                            <span className="text-gray-600 text-sm">Standard</span>
                            {typeof feature.standard === "boolean" ? (
                              feature.standard ? (
                                <Check className="w-5 h-5 text-[#AE0059]" />
                              ) : (
                                <X className="w-5 h-5 text-gray-300" />
                              )
                            ) : (
                              <span className="text-gray-900 text-sm font-medium">{feature.standard}</span>
                            )}
                          </div>
                          {/* Premium */}
                          <div className="flex items-center justify-between px-4 py-3">
                            <span className="text-gray-600 text-sm">Premium</span>
                            {typeof feature.premium === "boolean" ? (
                              feature.premium ? (
                                <Check className="w-5 h-5 text-[#AE0059]" />
                              ) : (
                                <X className="w-5 h-5 text-gray-300" />
                              )
                            ) : (
                              <span className="text-gray-900 text-sm font-medium">{feature.premium}</span>
                            )}
                          </div>
                          {/* Business */}
                          <div className="flex items-center justify-between px-4 py-3">
                            <span className="text-gray-600 text-sm">Business</span>
                            {typeof feature.business === "boolean" ? (
                              feature.business ? (
                                <Check className="w-5 h-5 text-[#AE0059]" />
                              ) : (
                                <X className="w-5 h-5 text-gray-300" />
                              )
                            ) : (
                              <span className="text-gray-900 text-sm font-medium">{feature.business}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Comparison - Table Layout */}
            <div className="comparison-table hidden md:block opacity-0">
              {comparisonFeatures.map((section, sectionIdx) => (
                <div key={sectionIdx} className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 px-6">
                    {section.category}
                  </h3>
                  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                    {/* Header Row */}
                    {sectionIdx === 0 && (
                      <div className="grid grid-cols-4 gap-4 p-6 bg-gray-50 border-b border-gray-200">
                        <div className="font-semibold text-gray-900">Feature</div>
                        <div className="text-center font-semibold text-gray-900">Standard</div>
                        <div className="text-center font-semibold text-gray-900">Premium</div>
                        <div className="text-center font-semibold text-gray-900">Business</div>
                      </div>
                    )}

                    {/* Feature Rows */}
                    {section.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className={`grid grid-cols-4 gap-4 p-6 ${
                          idx !== section.features.length - 1 ? "border-b border-gray-200" : ""
                        }`}
                      >
                        <div className="text-gray-700">{feature.name}</div>
                        <div className="text-center">
                          {typeof feature.standard === "boolean" ? (
                            feature.standard ? (
                              <Check className="w-5 h-5 text-[#AE0059] mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-gray-700">{feature.standard}</span>
                          )}
                        </div>
                        <div className="text-center">
                          {typeof feature.premium === "boolean" ? (
                            feature.premium ? (
                              <Check className="w-5 h-5 text-[#AE0059] mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-gray-700">{feature.premium}</span>
                          )}
                        </div>
                        <div className="text-center">
                          {typeof feature.business === "boolean" ? (
                            feature.business ? (
                              <Check className="w-5 h-5 text-[#AE0059] mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            )
                          ) : (
                            <span className="text-gray-700">{feature.business}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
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
                Pricing FAQs
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about our pricing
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Join thousands of customers who trust USI FX for their international transfers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/individuals">
                  Start Free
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
