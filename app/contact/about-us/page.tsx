"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Globe, Shield, TrendingUp, Award, Target, Heart } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "200+", label: "Countries Served" },
  { value: "$5B+", label: "Transaction Volume" },
  { value: "1M+", label: "Happy Customers" },
  { value: "500+", label: "Team Members" }
];

const values = [
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Your security is our priority. We use bank-grade encryption and comply with international regulations to keep your money safe."
  },
  {
    icon: Users,
    title: "Customer First",
    description: "We put customers at the heart of everything we do, delivering exceptional service and support at every step."
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Operating across 200+ countries with a truly international team that understands local needs and global standards."
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "We continuously innovate to provide faster, cheaper, and more convenient ways to send money across borders."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every transaction, every interaction, and every innovation we bring to market."
  },
  {
    icon: Heart,
    title: "Social Impact",
    description: "We believe in making a positive impact on communities by enabling financial inclusion and economic opportunity."
  }
];

const milestones = [
  {
    year: "2015",
    title: "Company Founded",
    description: "USI FX was established with a mission to make international payments simple and affordable."
  },
  {
    year: "2017",
    title: "1 Million Customers",
    description: "Reached our first million customers across 50 countries, proving our value proposition."
  },
  {
    year: "2019",
    title: "Series B Funding",
    description: "Raised $50M in Series B to expand our global network and technology infrastructure."
  },
  {
    year: "2021",
    title: "Global Expansion",
    description: "Expanded to 200+ countries with new payment corridors and partnerships."
  },
  {
    year: "2023",
    title: "$5B+ Volume",
    description: "Processed over $5 billion in annual transaction volume, helping millions worldwide."
  },
  {
    year: "2024",
    title: "Industry Leader",
    description: "Recognized as one of the fastest-growing fintech companies globally."
  }
];

export default function AboutUsPage() {
  const container = useRef(null);

  useGSAP(() => {
    // Stats animation
    const statCards = gsap.utils.toArray(".stat-card");
    statCards.forEach((card: any) => {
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

    // Values cards
    const valueCards = gsap.utils.toArray(".value-card");
    valueCards.forEach((card: any) => {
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

    // Milestones
    const milestoneCards = gsap.utils.toArray(".milestone-card");
    milestoneCards.forEach((card: any) => {
      gsap.fromTo(card,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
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
              <span>Contact</span>
              <span>/</span>
              <span className="text-white font-medium">About Us</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              About
              <br />
              <span className="text-white/90">USI FX</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Making international payments simple, fast, and affordable for everyone, everywhere.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Stats */}
      <section className="py-20 md:py-28 bg-white">
        <div className="mx-auto max-w-5xl space-y-12 md:space-y-16 px-6">
          <div className="relative z-10 mx-auto max-w-2xl space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              USI FX in Numbers
            </h2>
            <p className="text-lg text-gray-600">
              Powering international payments for millions of customers across the globe
            </p>
          </div>

          <div className="grid gap-12 divide-y *:text-center md:grid-cols-4 md:gap-6 md:divide-x md:divide-y-0">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card space-y-3 pt-12 md:pt-0 opacity-0">
                <div className="text-5xl md:text-6xl font-black text-gray-900">
                  {stat.value}
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Founded in 2015, USI FX was born from a simple observation: sending money internationally was too slow, expensive, and complicated. We knew there had to be a better way.
                  </p>
                  <p>
                    Our founders, who had experienced the frustrations of traditional money transfer services firsthand, set out to build a platform that would make international payments as easy as sending a text message.
                  </p>
                  <p>
                    Today, we serve over 1 million customers across 200+ countries, processing billions in transactions annually. We've built partnerships with leading banks and financial institutions worldwide, creating a truly global payment network.
                  </p>
                  <p>
                    But we're not stopping there. We continue to innovate, expand our services, and work towards our vision of a world where money moves freely, securely, and instantly across borders.
                  </p>
                </div>
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden border border-gray-200">
                <Image
                  src="/blog/Card 1.png"
                  alt="Our Story"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="group bg-white rounded-xl border border-gray-200 p-8 hover:border-[#AE0059] hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <Target className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  To empower individuals and businesses worldwide by providing fast, secure, and affordable international payment solutions that break down financial barriers and connect people across borders.
                </p>
              </div>

              <div className="group bg-white rounded-xl border border-gray-200 p-8 hover:border-[#AE0059] hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                  <Globe className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  A world where sending money internationally is as simple, fast, and affordable as making a local payment - enabling global economic participation and financial inclusion for all.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Values
              </h2>
              <p className="text-xl text-gray-600">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="value-card group bg-white rounded-xl border border-gray-200 p-6 hover:border-[#AE0059] hover:shadow-lg transition-all duration-300 opacity-0"
                  >
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#AE0059]/10 transition-colors">
                      <Icon className="w-6 h-6 text-gray-700 group-hover:text-[#AE0059] transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600">
                Key milestones in our growth story
              </p>
            </div>

            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="milestone-card bg-white rounded-xl border border-gray-200 p-6 flex gap-6 opacity-0"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#AE0059] to-[#D84B7F] flex items-center justify-center">
                      <span className="text-white font-black text-lg">{milestone.year}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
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
              Join Our Journey
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Be part of the global payment revolution. Start sending money with USI FX today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/individuals">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/contact/contact-us">
                  Contact Us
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
