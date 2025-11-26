"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Clock, User, TrendingUp, Globe, Shield, Smartphone, CreditCard, Users } from "lucide-react";
import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { id: "all", name: "All Guides" },
  { id: "getting-started", name: "Getting Started" },
  { id: "individuals", name: "Individuals" },
  { id: "business", name: "Business" },
  { id: "developers", name: "Developers" }
];

const guides = [
  {
    id: 1,
    title: "How to Send Your First International Transfer",
    category: "getting-started",
    description: "Step-by-step guide to sending money abroad using USI FX. Learn about verification, payment methods, and tracking your transfer.",
    readTime: "5 min read",
    icon: Globe,
    difficulty: "Beginner",
    link: "/coming-soon"
  },
  {
    id: 2,
    title: "Understanding Exchange Rates and Fees",
    category: "getting-started",
    description: "Learn how exchange rates work, what fees to expect, and how to get the best rates for your international transfers.",
    readTime: "7 min read",
    icon: TrendingUp,
    difficulty: "Beginner",
    link: "/coming-soon"
  },
  {
    id: 3,
    title: "Sending Money as a Freelancer",
    category: "individuals",
    description: "Best practices for freelancers who receive international payments. Tips on managing multiple currencies and minimizing fees.",
    readTime: "10 min read",
    icon: User,
    difficulty: "Intermediate",
    link: "/coming-soon"
  },
  {
    id: 4,
    title: "Managing Multi-Currency Accounts",
    category: "individuals",
    description: "How to hold, exchange, and manage funds in multiple currencies. Perfect for expats and frequent travelers.",
    readTime: "8 min read",
    icon: CreditCard,
    difficulty: "Intermediate",
    link: "/coming-soon"
  },
  {
    id: 5,
    title: "Setting Up Your Business Account",
    category: "business",
    description: "Complete guide to opening a business account, adding team members, and configuring payment workflows for your company.",
    readTime: "12 min read",
    icon: Users,
    difficulty: "Beginner",
    link: "/coming-soon"
  },
  {
    id: 6,
    title: "API Integration Best Practices",
    category: "developers",
    description: "Technical guide for integrating USI FX API into your application. Includes authentication, error handling, and webhooks.",
    readTime: "15 min read",
    icon: BookOpen,
    difficulty: "Advanced",
    link: "/coming-soon"
  },
  {
    id: 7,
    title: "Security Best Practices for International Transfers",
    category: "getting-started",
    description: "How to keep your account and transfers secure. Two-factor authentication, fraud prevention, and safe practices.",
    readTime: "6 min read",
    icon: Shield,
    difficulty: "Beginner",
    link: "/coming-soon"
  },
  {
    id: 8,
    title: "Using the Mobile App: Complete Guide",
    category: "individuals",
    description: "Master the USI FX mobile app. Learn about features, shortcuts, and tips to send money on the go.",
    readTime: "9 min read",
    icon: Smartphone,
    difficulty: "Beginner",
    link: "/coming-soon"
  },
  {
    id: 9,
    title: "Batch Payments for Businesses",
    category: "business",
    description: "How to process multiple payments at once, schedule recurring transfers, and manage payroll internationally.",
    readTime: "11 min read",
    icon: Users,
    difficulty: "Intermediate",
    link: "/coming-soon"
  }
];

export default function GuidesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const container = useRef(null);

  const filteredGuides = activeCategory === "all"
    ? guides
    : guides.filter(guide => guide.category === activeCategory);

  useGSAP(() => {
    // Category buttons
    gsap.fromTo(".category-btn",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".category-btn",
          start: "top 85%",
        }
      }
    );

    // Guide cards
    ScrollTrigger.batch(".guide-card", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      },
      start: "top 85%",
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
              <span>Resources</span>
              <span>/</span>
              <span className="text-white font-medium">Guides</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Helpful
              <br />
              <span className="text-white/90">Guides</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Step-by-step tutorials and best practices for using USI FX effectively.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`category-btn px-6 py-3 rounded-lg font-semibold transition-all ${
                    activeCategory === category.id
                      ? "bg-[#AE0059] text-white"
                      : "bg-white border border-gray-200 text-gray-700 hover:border-[#AE0059]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {activeCategory === "all" ? "All Guides" : categories.find(c => c.id === activeCategory)?.name}
              </h2>
              <p className="text-xl text-gray-600">
                {filteredGuides.length} {filteredGuides.length === 1 ? 'guide' : 'guides'} available
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGuides.map((guide) => {
                const Icon = guide.icon;
                return (
                  <Link
                    href={guide.link}
                    key={guide.id}
                    className="guide-card group bg-white rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center group-hover:bg-[#AE0059] transition-colors">
                        <Icon className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors" />
                      </div>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                        {guide.difficulty}
                      </span>
                    </div>

                    <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-[#AE0059] transition-colors">
                      {guide.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {guide.description}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{guide.readTime}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Popular Topics
              </h2>
              <p className="text-xl text-gray-600">
                Most searched guides and tutorials
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">Getting Started</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      How to verify your account
                    </Link>
                  </li>
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      First transfer checklist
                    </Link>
                  </li>
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      Understanding fees
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">For Businesses</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      API integration guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      Batch payment setup
                    </Link>
                  </li>
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      Team management
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">Security</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      Enable 2FA authentication
                    </Link>
                  </li>
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      Fraud prevention tips
                    </Link>
                  </li>
                  <li>
                    <Link href="/coming-soon" className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      Account security checklist
                    </Link>
                  </li>
                </ul>
              </div>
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
              Need More Help?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is ready to assist you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/contact/contact-us">
                  Contact Support
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/resources/faqs">
                  View FAQs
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
