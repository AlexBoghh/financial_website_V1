"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Users, TrendingUp, Shield, Globe, Zap, HeartHandshake } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: TrendingUp,
    title: "Revenue Growth",
    description: "Expand your revenue streams with competitive commission structures and performance incentives."
  },
  {
    icon: Users,
    title: "Customer Base",
    description: "Access our extensive network of customers across 200+ countries worldwide."
  },
  {
    icon: Shield,
    title: "Trusted Brand",
    description: "Partner with a regulated, secure, and trusted fintech platform."
  },
  {
    icon: Zap,
    title: "Advanced Technology",
    description: "Leverage our cutting-edge API and whitelabel solutions for seamless integration."
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Expand your business internationally with our extensive corridor coverage."
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    description: "Get dedicated partner managers and 24/7 technical support."
  }
];

const partnershipTypes = [
  {
    title: "Technology Partners",
    description: "Integrate our payment infrastructure into your platform with our robust APIs and SDK.",
    features: [
      "Full API access and documentation",
      "Whitelabel solutions available",
      "Technical onboarding support",
      "Developer resources and tools"
    ],
    image: "/blog/Card 1.png"
  },
  {
    title: "Distribution Partners",
    description: "Offer USI FX services to your customers and earn revenue share on every transaction.",
    features: [
      "Competitive commission structure",
      "Marketing materials and support",
      "Co-branded solutions",
      "Performance-based incentives"
    ],
    image: "/blog/slide 1.png"
  },
  {
    title: "Strategic Partners",
    description: "Collaborate on large-scale initiatives and joint ventures to expand market presence.",
    features: [
      "Custom partnership agreements",
      "Joint marketing initiatives",
      "Exclusive market opportunities",
      "Dedicated account management"
    ],
    image: "/blog/Card 2.png"
  }
];

const requirements = [
  "Established business with proven track record",
  "Compliance with local regulatory requirements",
  "Technical capability for integration (for tech partners)",
  "Commitment to customer service excellence",
  "Alignment with USI FX values and mission"
];

const steps = [
  {
    number: "01",
    title: "Submit Application",
    description: "Complete our partnership application form with your business details and partnership interests."
  },
  {
    number: "02",
    title: "Initial Review",
    description: "Our partnerships team reviews your application and conducts initial due diligence."
  },
  {
    number: "03",
    title: "Discussion & Planning",
    description: "Meet with our team to discuss partnership structure, terms, and integration plans."
  },
  {
    number: "04",
    title: "Agreement & Onboarding",
    description: "Sign partnership agreement and begin onboarding with dedicated support from our team."
  }
];

export default function BecomePartnerPage() {
  const container = useRef(null);

  useGSAP(() => {
    // Benefits cards
    ScrollTrigger.batch(".benefit-card", {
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

    // Partnership type cards
    ScrollTrigger.batch(".partnership-card", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      },
      start: "top 85%",
    });

    // Steps
    ScrollTrigger.batch(".step-card", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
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
              <span className="text-white font-medium">Become a Partner</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Grow Together
              <br />
              <span className="text-white/90">As Partners</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto mb-10">
              Join our global partner ecosystem and unlock new opportunities for growth and innovation.
            </p>

            <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
              <Link href="#apply">
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Why Partner with USI FX?
              </h2>
              <p className="text-xl text-gray-600">
                Access exclusive benefits and resources to accelerate your business growth
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={index}
                    className="benefit-card bg-white rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-[#AE0059]" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Partnership Opportunities
              </h2>
              <p className="text-xl text-gray-600">
                Choose the partnership model that fits your business goals
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {partnershipTypes.map((type, index) => (
                <div
                  key={index}
                  className="partnership-card bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-video bg-gray-100">
                    <Image
                      src={type.image}
                      alt={type.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {type.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {type.description}
                    </p>
                    <ul className="space-y-2">
                      {type.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 text-[#AE0059] mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Partner Requirements
              </h2>
              <p className="text-xl text-gray-600">
                We seek partners who share our commitment to excellence
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
              <ul className="space-y-4">
                {requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#AE0059] mt-0.5 flex-shrink-0" />
                    <span className="text-lg text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Partnership Process
              </h2>
              <p className="text-xl text-gray-600">
                Four simple steps to becoming a USI FX partner
              </p>
            </div>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="step-card bg-white rounded-xl p-6 border border-gray-200 flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#AE0059] to-[#D84B7F] flex items-center justify-center">
                      <span className="text-2xl font-black text-white">{step.number}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Application */}
      <section id="apply" className="relative py-24 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Partner with Us?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Take the first step towards a successful partnership. Our team is ready to discuss how we can grow together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/business/contact-sales">
                  Submit Application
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
