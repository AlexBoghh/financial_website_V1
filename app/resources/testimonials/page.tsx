"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star, Quote, ArrowRight, Building2, User } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Entrepreneur",
    company: "Johnson Imports",
    type: "business",
    rating: 5,
    text: "USI FX has transformed how we handle international payments. The API integration was seamless, and we've saved thousands on FX fees. Their support team is incredibly responsive.",
    image: null
  },
  {
    name: "Michael Chen",
    role: "Freelance Developer",
    company: null,
    type: "individual",
    rating: 5,
    text: "As a digital nomad, I send money to family regularly. USI FX offers the best rates I've found, and transfers are always fast. The mobile app makes everything so convenient.",
    image: null
  },
  {
    name: "Priya Patel",
    role: "CFO",
    company: "TechVentures Ltd",
    type: "business",
    rating: 5,
    text: "We process hundreds of international transactions monthly. The whitelabel solution from USI FX integrated perfectly into our platform. Our clients love the experience.",
    image: null
  },
  {
    name: "James Martinez",
    role: "Small Business Owner",
    company: "Martinez Trading Co.",
    type: "business",
    rating: 5,
    text: "Switching to USI FX was the best decision for our business. Real-time exchange rates, transparent fees, and excellent customer service. Highly recommended!",
    image: null
  },
  {
    name: "Emma Thompson",
    role: "Student",
    company: null,
    type: "individual",
    rating: 5,
    text: "I'm studying abroad and need to manage money between countries. USI FX makes it easy and affordable. The app is intuitive and I always know exactly what I'm paying.",
    image: null
  },
  {
    name: "David Kim",
    role: "CTO",
    company: "PayFlow Systems",
    type: "business",
    rating: 5,
    text: "The developer experience is outstanding. Clear documentation, reliable API, and responsive support. We integrated their payment infrastructure in just two weeks.",
    image: null
  },
  {
    name: "Ana Rodriguez",
    role: "Expat",
    company: null,
    type: "individual",
    rating: 5,
    text: "Living overseas means constantly sending money back home. USI FX has the fastest transfers and best rates. It's my go-to service for all international payments.",
    image: null
  },
  {
    name: "Robert Taylor",
    role: "Finance Director",
    company: "Global Exports Inc",
    type: "business",
    rating: 5,
    text: "Managing multi-currency accounts has never been easier. The platform is robust, secure, and the reporting features help us stay compliant. Excellent service.",
    image: null
  }
];

const stats = [
  { value: "50K+", label: "Happy Customers" },
  { value: "200+", label: "Countries Served" },
  { value: "99.9%", label: "Customer Satisfaction" },
  { value: "$2B+", label: "Processed Annually" }
];

export default function TestimonialsPage() {
  const container = useRef(null);

  useGSAP(() => {
    // Stats
    ScrollTrigger.batch(".stat-card", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, y: 20, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      },
      start: "top 85%",
    });

    // Testimonial cards
    ScrollTrigger.batch(".testimonial-card", {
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
              <span className="text-white font-medium">Testimonials</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              What Our Customers
              <br />
              <span className="text-white/90">Are Saying</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Real stories from individuals and businesses who trust USI FX for their international payments.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="stat-card bg-white rounded-xl p-6 border border-gray-200 text-center"
                >
                  <div className="text-4xl font-black text-[#AE0059] mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Customer Stories
              </h2>
              <p className="text-xl text-gray-600">
                Trusted by individuals and businesses worldwide
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="testimonial-card bg-white rounded-xl p-8 border border-gray-200 hover:border-[#AE0059] transition-colors"
                >
                  <div className="flex items-start justify-between mb-6">
                    <Quote className="w-10 h-10 text-[#AE0059] opacity-50" />
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                      {testimonial.type === "business" ? (
                        <Building2 className="w-6 h-6 text-gray-600" />
                      ) : (
                        <User className="w-6 h-6 text-gray-600" />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role}
                        {testimonial.company && ` • ${testimonial.company}`}
                      </div>
                    </div>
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
              Join Thousands of Satisfied Customers
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Start sending money globally with better rates, faster transfers, and exceptional service.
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
