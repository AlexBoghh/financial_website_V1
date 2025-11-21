"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, User, Tag, Calendar, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { blogPosts } from "../blog-data";
import { notFound } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect, use } from "react";

gsap.registerPlugin(ScrollTrigger);

interface BlogDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const container = useRef(null);
  const { slug } = use(params);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  useGSAP(() => {
    // Hero content
    gsap.fromTo(".hero-content",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      }
    );

    // Article content
    gsap.fromTo(".article-content",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".article-content",
          start: "top 85%",
        }
      }
    );

    // Related posts
    ScrollTrigger.batch(".related-card", {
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

  const categoryName = post.category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main ref={container} className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-24">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto hero-content">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-white/70 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/resources/blog" className="hover:text-white transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-white font-medium">{post.title}</span>
            </div>

            {/* Category Badge */}
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-lg">
                {categoryName}
              </span>
              <span className="flex items-center gap-2 text-white/90 text-sm">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-[1.1]">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
              <div className="flex items-center gap-2">
                {post.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Featured Image */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="relative aspect-video bg-gray-200 rounded-xl overflow-hidden border border-gray-300">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <article className="article-content prose prose-lg max-w-none">
              {/* Excerpt */}
              <p className="text-xl text-gray-600 leading-relaxed mb-8 font-medium">
                {post.excerpt}
              </p>

              {/* Main Content */}
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Introduction</h2>
                <p>
                  In today's interconnected global economy, the way we handle international payments continues to evolve at a rapid pace. This development represents a significant step forward in our mission to make cross-border transactions faster, more affordable, and more accessible to everyone.
                </p>
                <p>
                  Our team has been working tirelessly to bring this innovation to market, and we're excited to share the details with you. This article will walk you through everything you need to know about this latest development and how it can benefit you or your business.
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Key Features and Benefits</h2>
                <p>
                  One of the most significant advantages is the dramatic improvement in processing speed. What used to take several business days can now be completed in a matter of hours or even minutes, depending on the corridor and payment method selected.
                </p>

                <div className="bg-gray-50 border-l-4 border-[#AE0059] p-6 my-8 rounded-r-lg">
                  <p className="text-gray-700 italic mb-0">
                    "The speed and efficiency improvements we've achieved represent years of development and partnerships with financial institutions worldwide. We're proud to offer our customers a truly world-class experience."
                  </p>
                </div>

                <p>
                  Cost reduction is another critical factor. By optimizing our infrastructure and leveraging strategic partnerships, we've been able to significantly reduce transaction fees while maintaining the highest security standards. This means more money stays in your pocket with every transfer.
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">How It Works</h2>
                <p>
                  The process has been designed with simplicity in mind. Users can initiate transfers through our web platform or mobile app with just a few clicks. The system automatically selects the optimal routing and processing method based on the specific corridor and amount.
                </p>
                <p>
                  Behind the scenes, advanced algorithms monitor exchange rates in real-time, ensuring you always receive competitive pricing. Our compliance systems work seamlessly to verify transactions while minimizing delays, providing both security and speed.
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Real-World Applications</h2>
                <p>
                  For individuals, this means sending money to family abroad has never been easier. Whether you're supporting relatives, paying for education expenses, or managing property investments overseas, the enhanced speed and reduced costs make a real difference.
                </p>
                <p>
                  Businesses benefit from improved cash flow management and the ability to make timely payments to international suppliers and partners. The API integration options also allow companies to embed these capabilities directly into their existing systems and workflows.
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Security and Compliance</h2>
                <p>
                  Security remains our top priority. All transactions are protected by bank-grade encryption, and we maintain compliance with regulatory requirements in every jurisdiction where we operate. Our systems undergo regular security audits by independent third parties to ensure the highest standards are maintained.
                </p>
                <p>
                  Multi-factor authentication, transaction monitoring, and fraud detection systems work together to protect your funds and personal information at every step of the process.
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Looking Ahead</h2>
                <p>
                  This is just the beginning. We're continuously working on expanding our network, adding new features, and improving the user experience. Our roadmap includes support for additional currencies, enhanced mobile capabilities, and even faster processing times.
                </p>
                <p>
                  We're committed to listening to customer feedback and evolving our services to meet the changing needs of the global community. Stay tuned for more updates and innovations in the coming months.
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">Conclusion</h2>
                <p>
                  The future of international payments is here, and we're excited to be leading the way. Whether you're an individual sending money to loved ones or a business managing global operations, these improvements are designed to make your life easier.
                </p>
                <p>
                  Get started today and experience the difference for yourself. If you have any questions or need assistance, our support team is always ready to help.
                </p>
              </div>

              {/* Share Section */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">Share this article</h3>
                  <div className="flex items-center gap-3">
                    <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#AE0059] hover:text-white transition-colors flex items-center justify-center">
                      <Facebook className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#AE0059] hover:text-white transition-colors flex items-center justify-center">
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#AE0059] hover:text-white transition-colors flex items-center justify-center">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#AE0059] hover:text-white transition-colors flex items-center justify-center">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
                Related Articles
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    href={`/resources/blog/${relatedPost.slug}`}
                    key={relatedPost.slug}
                    className="related-card group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all"
                  >
                    <div className="relative bg-gray-100 aspect-video">
                      <Image
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                          {categoryName}
                        </span>
                        <span className="text-xs text-gray-500">{relatedPost.date}</span>
                      </div>

                      <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-[#AE0059] transition-colors">
                        {relatedPost.title}
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {relatedPost.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {relatedPost.author}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {relatedPost.readTime}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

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
