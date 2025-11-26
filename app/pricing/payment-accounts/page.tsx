"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, X, Info, Wallet, Briefcase, Building, Settings, CreditCard, Send, Shield } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Personal",
    description: "For individuals",
    price: "Free",
    priceDetail: "No monthly fee",
    features: [
      "Multi-currency account",
      "Hold up to 10 currencies",
      "Free currency conversion",
      "Send & receive money",
      "Virtual debit card",
      "Mobile app access",
      "Standard support",
      "Transaction history",
      "Monthly statements"
    ],
    notIncluded: [
      "Physical debit card",
      "Priority support",
      "Business features"
    ],
    limits: {
      currencies: "10",
      monthlyVolume: "$25,000",
      balance: "$100,000"
    },
    cta: "Open Account",
    ctaLink: "/individuals",
    popular: false,
    icon: Wallet
  },
  {
    name: "Premium",
    description: "For frequent users",
    price: "$9.99",
    priceDetail: "per month",
    features: [
      "Everything in Personal",
      "Hold up to 30 currencies",
      "Better exchange rates",
      "Physical debit card",
      "Priority support",
      "Instant notifications",
      "Advanced analytics",
      "Export statements",
      "Custom alerts",
      "No ATM fees"
    ],
    notIncluded: [
      "Business features",
      "Team access"
    ],
    limits: {
      currencies: "30",
      monthlyVolume: "$100,000",
      balance: "$500,000"
    },
    cta: "Start Premium",
    ctaLink: "/individuals",
    popular: true,
    icon: Briefcase
  },
  {
    name: "Business",
    description: "For companies",
    price: "$49",
    priceDetail: "per month",
    features: [
      "Everything in Premium",
      "Hold all 120+ currencies",
      "Best exchange rates",
      "Multiple physical cards",
      "24/7 dedicated support",
      "Team member access",
      "Expense management",
      "Accounting integrations",
      "API access",
      "Advanced security",
      "Custom reporting",
      "Bulk payments"
    ],
    notIncluded: [],
    limits: {
      currencies: "120+",
      monthlyVolume: "Unlimited",
      balance: "Unlimited"
    },
    cta: "Contact Sales",
    ctaLink: "/business/contact-sales",
    popular: false,
    icon: Building
  }
];

const currencySupport = [
  { code: "USD", name: "US Dollar", countryCode: "US" },
  { code: "EUR", name: "Euro", countryCode: "EU" },
  { code: "GBP", name: "British Pound", countryCode: "GB" },
  { code: "AUD", name: "Australian Dollar", countryCode: "AU" },
  { code: "CAD", name: "Canadian Dollar", countryCode: "CA" },
  { code: "JPY", name: "Japanese Yen", countryCode: "JP" },
  { code: "CHF", name: "Swiss Franc", countryCode: "CH" },
  { code: "INR", name: "Indian Rupee", countryCode: "IN" },
  { code: "SGD", name: "Singapore Dollar", countryCode: "SG" },
  { code: "HKD", name: "Hong Kong Dollar", countryCode: "HK" },
  { code: "NZD", name: "New Zealand Dollar", countryCode: "NZ" },
  { code: "PKR", name: "Pakistani Rupee", countryCode: "PK" },
  { code: "CNY", name: "Chinese Yuan", countryCode: "CN" },
  { code: "MXN", name: "Mexican Peso", countryCode: "MX" },
  { code: "BRL", name: "Brazilian Real", countryCode: "BR" },
  { code: "ZAR", name: "South African Rand", countryCode: "ZA" },
  { code: "AED", name: "UAE Dirham", countryCode: "AE" },
  { code: "THB", name: "Thai Baht", countryCode: "TH" },
  { code: "MYR", name: "Malaysian Ringgit", countryCode: "MY" },
  { code: "PHP", name: "Philippine Peso", countryCode: "PH" },
  { code: "IDR", name: "Indonesian Rupiah", countryCode: "ID" },
  { code: "VND", name: "Vietnamese Dong", countryCode: "VN" },
  { code: "KRW", name: "South Korean Won", countryCode: "KR" },
  { code: "SEK", name: "Swedish Krona", countryCode: "SE" }
];

const accountFeatures = [
  {
    category: "Account Management",
    icon: Settings,
    items: [
      "Multi-currency wallets",
      "Real-time exchange rates",
      "Instant currency conversion",
      "Balance notifications",
      "Transaction alerts",
      "Spending analytics"
    ]
  },
  {
    category: "Cards & Payments",
    icon: CreditCard,
    items: [
      "Virtual debit cards",
      "Physical cards (Premium+)",
      "Apple Pay & Google Pay",
      "Online payments",
      "ATM withdrawals",
      "Contactless payments"
    ]
  },
  {
    category: "Money Transfer",
    icon: Send,
    items: [
      "Send to bank accounts",
      "Receive from anyone",
      "Instant transfers",
      "Batch payments",
      "Recurring payments",
      "Request money"
    ]
  },
  {
    category: "Security & Compliance",
    icon: Shield,
    items: [
      "2FA authentication",
      "Biometric login",
      "FCA regulated",
      "FSCS protected",
      "Fraud monitoring",
      "Secure encryption"
    ]
  }
];

const fees = [
  {
    service: "Account Opening",
    personal: "Free",
    premium: "Free",
    business: "Free"
  },
  {
    service: "Monthly Fee",
    personal: "$0",
    premium: "$9.99",
    business: "$49"
  },
  {
    service: "Currency Conversion",
    personal: "0.5%",
    premium: "0.35%",
    business: "0.25%"
  },
  {
    service: "ATM Withdrawal",
    personal: "$2.50",
    premium: "Free",
    business: "Free"
  },
  {
    service: "Physical Card",
    personal: "Not available",
    premium: "$5/card",
    business: "Included"
  },
  {
    service: "Wire Transfer (Outgoing)",
    personal: "$15",
    premium: "$10",
    business: "$5"
  }
];

const faqs = [
  {
    question: "What is a multi-currency account?",
    answer: "A multi-currency account allows you to hold, send, and receive money in multiple currencies within a single account. This eliminates the need for multiple bank accounts and reduces currency conversion fees."
  },
  {
    question: "How does currency conversion work?",
    answer: "We use real-time mid-market exchange rates with a small transparent fee (0.25%-0.5% depending on your plan). You can convert between currencies instantly at any time."
  },
  {
    question: "Are my funds protected?",
    answer: "Yes, we're FCA regulated and your funds are protected by the FSCS up to £85,000. We use bank-grade security with encryption, 2FA, and fraud monitoring."
  },
  {
    question: "Can I get a physical debit card?",
    answer: "Physical debit cards are available on Premium and Business plans. Personal account holders can use virtual cards for online payments and mobile wallets."
  },
  {
    question: "What currencies can I hold?",
    answer: "Personal accounts support 10 major currencies, Premium supports 30, and Business accounts can hold all 120+ currencies we support globally."
  },
  {
    question: "Can I receive my salary in this account?",
    answer: "Yes! All accounts can receive incoming transfers in any supported currency. Business accounts are perfect for receiving client payments and managing business expenses."
  }
];

export default function PaymentAccountsPricingPage() {
  const container = useRef(null);

  useGSAP(() => {
    // Set initial states
    gsap.set(".plan-card", { opacity: 0, y: 15 });
    gsap.set(".currency-card", { opacity: 0 });
    gsap.set(".feature-card", { opacity: 0, y: 10 });
    gsap.set(".fees-table", { opacity: 0 });
    gsap.set(".faq-item", { opacity: 0 });

    // Plan cards - batch animation
    ScrollTrigger.batch(".plan-card", {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          overwrite: true
        });
      },
      start: "top 88%",
      once: true
    });

    // Currency cards - fast batch animation
    ScrollTrigger.batch(".currency-card", {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          duration: 0.3,
          stagger: 0.02,
          ease: "power1.out",
          overwrite: true
        });
      },
      start: "top 90%",
      once: true
    });

    // Feature cards - batch animation
    ScrollTrigger.batch(".feature-card", {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: "power2.out",
          overwrite: true
        });
      },
      start: "top 88%",
      once: true
    });

    // Fees table - simple fade
    ScrollTrigger.batch(".fees-table", {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          overwrite: true
        });
      },
      start: "top 88%",
      once: true
    });

    // FAQ items - batch animation
    ScrollTrigger.batch(".faq-item", {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: "power2.out",
          overwrite: true
        });
      },
      start: "top 90%",
      once: true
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
              <span className="text-white font-medium">Payment Accounts</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Multi-Currency
              <br />
              <span className="text-white/90">Account Pricing</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              One account for all your currencies. Simple, transparent pricing.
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
                Choose Your Account Type
              </h2>
              <p className="text-xl text-gray-600">
                Start free, upgrade as your needs grow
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
                      <div className="mb-2">
                        <span className="text-5xl font-black text-gray-900">
                          {plan.price}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-6">
                        {plan.priceDetail}
                      </p>

                      {/* Account Limits */}
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Currencies</span>
                          <span className="font-semibold text-gray-900">{plan.limits.currencies}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Monthly Volume</span>
                          <span className="font-semibold text-gray-900">{plan.limits.monthlyVolume}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Max Balance</span>
                          <span className="font-semibold text-gray-900">{plan.limits.balance}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-[#AE0059] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                      {plan.notIncluded.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 opacity-40">
                          <X className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-500 text-sm">{feature}</span>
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

      {/* Supported Currencies */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Supported Currencies
              </h2>
              <p className="text-xl text-gray-600">
                Hold, send, and receive money in 120+ currencies
              </p>
            </div>

            <div className="currency-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {currencySupport.map((currency, index) => (
                <div
                  key={index}
                  className="currency-card group bg-white rounded-xl border border-gray-200 p-4 text-center hover:border-[#AE0059] hover:shadow-lg transition-all"
                >
                  <div className="mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <ReactCountryFlag
                      countryCode={currency.countryCode}
                      svg
                      style={{
                        width: '3em',
                        height: '3em',
                        borderRadius: '4px'
                      }}
                      title={currency.name}
                    />
                  </div>
                  <div className="font-bold text-gray-900 mb-1">{currency.code}</div>
                  <div className="text-xs text-gray-500 leading-tight">{currency.name}</div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-gray-600 mb-3">
                + 96 more currencies available worldwide
              </p>
              <Button asChild size="sm" variant="outline" className="border-2 border-gray-300 text-gray-900 hover:border-[#AE0059] hover:text-[#AE0059]">
                <Link href="/coverage/currencies">
                  View All Currencies
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Account Features */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Account Features
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to manage your global finances
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {accountFeatures.map((section, index) => {
                const Icon = section.icon;
                return (
                  <div
                    key={index}
                    className="feature-card group bg-white rounded-xl border border-gray-200 p-6 opacity-0 hover:border-[#AE0059] hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                      <Icon className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      {section.category}
                    </h3>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="mt-1">
                            <Check className="w-4 h-4 text-[#AE0059]" />
                          </div>
                          <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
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

      {/* Fees & Charges */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Transparent Fees
              </h2>
              <p className="text-xl text-gray-600">
                No hidden charges. Know exactly what you'll pay.
              </p>
            </div>

            {/* Mobile Layout - Stacked Cards */}
            <div className="fees-table md:hidden space-y-4 opacity-0">
              {fees.map((fee, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-xl p-4"
                >
                  <h4 className="font-semibold text-gray-900 mb-3 pb-3 border-b border-gray-100">
                    {fee.service}
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Personal</span>
                      <span className="text-sm font-medium text-gray-900">{fee.personal}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Premium</span>
                      <span className="text-sm font-medium text-gray-900">{fee.premium}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Business</span>
                      <span className="text-sm font-medium text-gray-900">{fee.business}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Layout - Table */}
            <div className="fees-table hidden md:block bg-white border border-gray-200 rounded-xl overflow-hidden opacity-0">
              {/* Header */}
              <div className="grid grid-cols-4 gap-4 p-6 bg-gray-50 border-b border-gray-200">
                <div className="font-semibold text-gray-900">Service</div>
                <div className="text-center font-semibold text-gray-900">Personal</div>
                <div className="text-center font-semibold text-gray-900">Premium</div>
                <div className="text-center font-semibold text-gray-900">Business</div>
              </div>

              {/* Rows */}
              {fees.map((fee, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-4 gap-4 p-6 ${
                    idx !== fees.length - 1 ? "border-b border-gray-200" : ""
                  }`}
                >
                  <div className="text-gray-700 font-medium">{fee.service}</div>
                  <div className="text-center text-gray-700">{fee.personal}</div>
                  <div className="text-center text-gray-700">{fee.premium}</div>
                  <div className="text-center text-gray-700">{fee.business}</div>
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
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about payment accounts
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
              Ready to Go Global?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Open your multi-currency account today and start managing money like a global citizen.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/individuals">
                  Open Free Account
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/solutions/payment-accounts">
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
