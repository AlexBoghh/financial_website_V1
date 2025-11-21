"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, ZoomIn } from "lucide-react";
import { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { id: "all", name: "All Images" },
  { id: "events", name: "Events" },
  { id: "team", name: "Team" },
  { id: "office", name: "Office Life" },
  { id: "product", name: "Product" }
];

const galleryItems = [
  {
    id: 1,
    title: "Annual Company Conference 2024",
    category: "events",
    image: "/blog/Card 1.png",
    description: "Our annual gathering bringing together teams from around the world"
  },
  {
    id: 2,
    title: "Product Launch Event",
    category: "events",
    image: "/blog/slide 1.png",
    description: "Celebrating the launch of our instant transfer platform"
  },
  {
    id: 3,
    title: "Engineering Team Collaboration",
    category: "team",
    image: "/blog/Card 2.png",
    description: "Our talented engineering team working on next-gen solutions"
  },
  {
    id: 4,
    title: "Customer Success Summit",
    category: "events",
    image: "/blog/slide 2.png",
    description: "Annual summit focused on customer success and partnership"
  },
  {
    id: 5,
    title: "Office Innovation Space",
    category: "office",
    image: "/blog/Card 3.png",
    description: "Modern workspace designed for creativity and collaboration"
  },
  {
    id: 6,
    title: "Product Development Workshop",
    category: "product",
    image: "/blog/slide 3.png",
    description: "Team brainstorming session for new features"
  },
  {
    id: 7,
    title: "Global Team Meeting",
    category: "team",
    image: "/blog/Card 4.png",
    description: "Monthly all-hands meeting with teams across continents"
  },
  {
    id: 8,
    title: "Mobile App Interface",
    category: "product",
    image: "/blog/slide 4.png",
    description: "Our award-winning mobile application design"
  },
  {
    id: 9,
    title: "Headquarters Lobby",
    category: "office",
    image: "/blog/image-1.jpg.png",
    description: "Welcome area at our global headquarters"
  },
  {
    id: 10,
    title: "Partnership Signing Ceremony",
    category: "events",
    image: "/blog/Card 1.png",
    description: "Strategic partnership agreement with major financial institution"
  },
  {
    id: 11,
    title: "Developer Team Sprint",
    category: "team",
    image: "/blog/Card 2.png",
    description: "Agile development sprint planning session"
  },
  {
    id: 12,
    title: "Dashboard Analytics View",
    category: "product",
    image: "/blog/slide 1.png",
    description: "Real-time analytics and reporting dashboard"
  }
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const container = useRef(null);

  const filteredItems = activeCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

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

    // Gallery items
    ScrollTrigger.batch(".gallery-item", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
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
              <span className="text-white font-medium">Gallery</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              Image
              <br />
              <span className="text-white/90">Gallery</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              A visual journey through USI FX - our team, events, and innovations.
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

      {/* Gallery Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {activeCategory === "all" ? "All Images" : categories.find(c => c.id === activeCategory)?.name}
              </h2>
              <p className="text-xl text-gray-600">
                {filteredItems.length} {filteredItems.length === 1 ? 'image' : 'images'} available
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="gallery-item group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-square bg-gray-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-6 w-full">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-white text-gray-900 hover:bg-gray-100 flex-1"
                          >
                            <ZoomIn className="w-4 h-4 mr-2" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent border-white text-white hover:bg-white hover:text-gray-900"
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                        {categories.find(c => c.id === item.category)?.name}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#AE0059] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Journey in Numbers
              </h2>
              <p className="text-xl text-gray-600">
                Capturing moments that matter
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl font-black text-[#AE0059] mb-2">200+</div>
                <div className="text-sm text-gray-600">Countries Served</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl font-black text-[#AE0059] mb-2">500+</div>
                <div className="text-sm text-gray-600">Team Members</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl font-black text-[#AE0059] mb-2">50+</div>
                <div className="text-sm text-gray-600">Office Locations</div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl font-black text-[#AE0059] mb-2">100+</div>
                <div className="text-sm text-gray-600">Events Annually</div>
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
              Join Our Team
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Be part of our journey to transform international payments. We're always looking for talented individuals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/contact/careers">
                  View Careers
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/about/about-us">
                  About Us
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
