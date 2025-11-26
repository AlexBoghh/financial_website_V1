"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Search, Download } from "lucide-react";
import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { id: "all", name: "All Releases" },
  { id: "product", name: "Product Launch" },
  { id: "company", name: "Company News" },
  { id: "partnership", name: "Partnerships" },
  { id: "expansion", name: "Market Expansion" }
];

const pressReleases = [
  {
    id: 1,
    title: "USI FX Announces Series B Funding of $75M to Accelerate Global Expansion",
    date: "2024-01-18",
    category: "company",
    excerpt: "Leading fintech company secures major funding round led by top-tier venture capital firms to expand operations across Asia-Pacific and Latin America.",
    image: "/blog/Card 1.png"
  },
  {
    id: 2,
    title: "USI FX Launches Instant Payment Corridor Between US and India",
    date: "2024-01-15",
    category: "product",
    excerpt: "New instant transfer service enables real-time money transfers between the United States and India, reducing transfer times from days to seconds.",
    image: "/blog/slide 1.png"
  },
  {
    id: 3,
    title: "USI FX Partners with Major Banks to Enhance Cross-Border Payment Infrastructure",
    date: "2024-01-10",
    category: "partnership",
    excerpt: "Strategic partnerships with leading financial institutions to provide seamless international payment solutions to millions of customers worldwide.",
    image: "/blog/Card 2.png"
  },
  {
    id: 4,
    title: "USI FX Expands Services to 15 New Countries in Europe and Africa",
    date: "2024-01-05",
    category: "expansion",
    excerpt: "Company reaches milestone of serving 200+ countries with expansion into new European and African markets, strengthening global presence.",
    image: "/blog/slide 2.png"
  },
  {
    id: 5,
    title: "USI FX Achieves PCI DSS Level 1 Certification for Enhanced Security",
    date: "2023-12-28",
    category: "company",
    excerpt: "Platform receives highest level of payment security certification, reinforcing commitment to protecting customer data and transactions.",
    image: "/blog/Card 3.png"
  },
  {
    id: 6,
    title: "USI FX Introduces AI-Powered Fraud Detection System",
    date: "2023-12-20",
    category: "product",
    excerpt: "Advanced machine learning technology reduces fraud by 95% while improving transaction approval rates for legitimate transfers.",
    image: "/blog/slide 3.png"
  },
  {
    id: 7,
    title: "USI FX Partners with Blockchain Payment Network for Faster Settlements",
    date: "2023-12-15",
    category: "partnership",
    excerpt: "Integration with leading blockchain network enables instant settlement for international transfers with reduced fees and enhanced transparency.",
    image: "/blog/Card 4.png"
  },
  {
    id: 8,
    title: "USI FX Surpasses $2 Billion in Annual Transaction Volume",
    date: "2023-12-10",
    category: "company",
    excerpt: "Company celebrates major milestone as transaction volume exceeds $2B, reflecting strong growth and customer trust in the platform.",
    image: "/blog/slide 4.png"
  }
];

export default function PressReleasePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const container = useRef(null);

  const filteredReleases = pressReleases.filter(release => {
    const matchesCategory = activeCategory === "all" || release.category === activeCategory;
    const matchesSearch = release.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         release.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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

    // Press release cards
    ScrollTrigger.batch(".press-card", {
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

  const latestRelease = pressReleases[0];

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
              <span className="text-white font-medium">Press Releases</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Press
              <br />
              <span className="text-white/90">Releases</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Latest news and announcements from USI FX.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Search */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search press releases..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#AE0059] focus:border-transparent text-gray-900 placeholder-gray-400 bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white border-b border-gray-200">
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

      {/* Latest Release */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Latest Release</h2>
            <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all grid md:grid-cols-2 gap-8">
              <div className="relative bg-gray-100 aspect-video md:aspect-auto">
                <Image
                  src={latestRelease.image}
                  alt={latestRelease.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-[#AE0059] text-white text-xs font-semibold rounded">
                    Latest
                  </span>
                  <span className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    {latestRelease.date}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {latestRelease.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {latestRelease.excerpt}
                </p>
                <div className="flex gap-3">
                  <Button className="bg-[#AE0059] hover:bg-[#8A0047] text-white">
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="border-gray-200">
                    <Download className="mr-2 w-4 h-4" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Press Releases Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                All Press Releases
              </h2>
              <p className="text-xl text-gray-600">
                {filteredReleases.length} {filteredReleases.length === 1 ? 'release' : 'releases'} found
              </p>
            </div>

            <div className="space-y-6">
              {filteredReleases.map((release) => (
                <div
                  key={release.id}
                  className="press-card group bg-white rounded-xl border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="relative md:w-64 aspect-video md:aspect-auto bg-gray-100 flex-shrink-0">
                      <Image
                        src={release.image}
                        alt={release.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                          {categories.find(c => c.id === release.category)?.name}
                        </span>
                        <span className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {release.date}
                        </span>
                      </div>

                      <h3 className="font-bold text-gray-900 text-xl mb-3 group-hover:text-[#AE0059] transition-colors">
                        {release.title}
                      </h3>

                      <p className="text-gray-600 leading-relaxed mb-4">
                        {release.excerpt}
                      </p>

                      <div className="flex gap-3">
                        <Button
                          variant="ghost"
                          className="text-[#AE0059] hover:text-[#8A0047] hover:bg-gray-50 px-0"
                        >
                          Read More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                        <Button variant="ghost" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                          <Download className="mr-2 w-4 h-4" />
                          PDF
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Media Contact
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              For media inquiries, interviews, or press materials, please contact our communications team.
            </p>
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-left">
                  <h3 className="font-bold text-gray-900 mb-2">Press Office</h3>
                  <p className="text-gray-600 mb-1">press@usifx.com</p>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-900 mb-2">Media Relations</h3>
                  <p className="text-gray-600 mb-1">media@usifx.com</p>
                  <p className="text-gray-600">+1 (555) 987-6543</p>
                </div>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Join thousands of customers who trust USI FX for their international payments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/individuals">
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
