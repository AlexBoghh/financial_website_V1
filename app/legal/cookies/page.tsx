"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Cookie, Shield, Settings, BarChart3, Target, Clock } from "lucide-react";

const cookieTypes = [
  {
    icon: Shield,
    name: "Essential Cookies",
    description: "Required for the website to function properly",
    required: true,
    examples: ["Session management", "Security tokens", "Load balancing"]
  },
  {
    icon: Settings,
    name: "Functional Cookies",
    description: "Remember your preferences and settings",
    required: false,
    examples: ["Language preferences", "Currency settings", "Saved recipients"]
  },
  {
    icon: BarChart3,
    name: "Analytics Cookies",
    description: "Help us understand how you use our platform",
    required: false,
    examples: ["Page views", "User journeys", "Feature usage"]
  },
  {
    icon: Target,
    name: "Marketing Cookies",
    description: "Deliver relevant advertisements and measure campaigns",
    required: false,
    examples: ["Ad targeting", "Campaign tracking", "Social media"]
  }
];

const cookieDetails = [
  {
    category: "Essential Cookies",
    cookies: [
      { name: "session_id", purpose: "Maintains your login session", duration: "Session", provider: "USI FX" },
      { name: "csrf_token", purpose: "Protects against cross-site request forgery", duration: "Session", provider: "USI FX" },
      { name: "security_check", purpose: "Fraud prevention and security", duration: "24 hours", provider: "USI FX" },
      { name: "consent_preferences", purpose: "Stores your cookie consent choices", duration: "1 year", provider: "USI FX" }
    ]
  },
  {
    category: "Functional Cookies",
    cookies: [
      { name: "language", purpose: "Remembers your language preference", duration: "1 year", provider: "USI FX" },
      { name: "currency_preference", purpose: "Stores your default currency", duration: "1 year", provider: "USI FX" },
      { name: "recent_recipients", purpose: "Remembers recent transfer recipients", duration: "90 days", provider: "USI FX" },
      { name: "ui_preferences", purpose: "Stores display and UI settings", duration: "1 year", provider: "USI FX" }
    ]
  },
  {
    category: "Analytics Cookies",
    cookies: [
      { name: "_ga", purpose: "Google Analytics - distinguishes users", duration: "2 years", provider: "Google" },
      { name: "_gid", purpose: "Google Analytics - distinguishes users", duration: "24 hours", provider: "Google" },
      { name: "_gat", purpose: "Google Analytics - throttle request rate", duration: "1 minute", provider: "Google" },
      { name: "mixpanel_id", purpose: "Product analytics and user behavior", duration: "1 year", provider: "Mixpanel" }
    ]
  },
  {
    category: "Marketing Cookies",
    cookies: [
      { name: "_fbp", purpose: "Facebook - ad delivery and measurement", duration: "90 days", provider: "Meta" },
      { name: "_gcl_au", purpose: "Google Ads - conversion tracking", duration: "90 days", provider: "Google" },
      { name: "li_sugr", purpose: "LinkedIn - ad targeting", duration: "90 days", provider: "LinkedIn" },
      { name: "utm_source", purpose: "Campaign tracking parameters", duration: "Session", provider: "USI FX" }
    ]
  }
];

const sections = [
  {
    id: "what-are-cookies",
    title: "What Are Cookies?",
    content: `Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when you visit a website. They help the website remember your preferences and improve your browsing experience.

Cookies can be "first-party" (set by USI FX) or "third-party" (set by our partners and service providers). They can also be "session" cookies (deleted when you close your browser) or "persistent" cookies (remain until they expire or you delete them).`
  },
  {
    id: "how-we-use",
    title: "How We Use Cookies",
    content: `We use cookies and similar technologies to:

**Essential Functions:**
• Keep you securely logged in
• Process your transactions safely
• Remember items in your transfer flow
• Protect against fraud and unauthorized access

**Improve Your Experience:**
• Remember your language and currency preferences
• Save your recent recipients for faster transfers
• Customize content based on your location
• Provide a seamless experience across devices

**Understand Usage:**
• Analyze how visitors use our platform
• Identify popular features and pages
• Detect and fix technical issues
• Measure the effectiveness of improvements

**Marketing & Advertising:**
• Show you relevant advertisements
• Measure the effectiveness of our campaigns
• Limit how often you see the same ad
• Understand which channels bring new customers`
  },
  {
    id: "your-choices",
    title: "Your Cookie Choices",
    content: `You have control over cookies on our platform:

**Cookie Consent Banner:**
When you first visit our website, you'll see a cookie consent banner where you can:
• Accept all cookies
• Reject non-essential cookies
• Customize your preferences by category

**Browser Settings:**
Most browsers allow you to:
• Block all cookies
• Block third-party cookies only
• Delete cookies when you close your browser
• Be notified when a cookie is set

**Opt-Out Tools:**
• Google Analytics: tools.google.com/dlpage/gaoptout
• Facebook: facebook.com/settings/?tab=ads
• LinkedIn: linkedin.com/psettings/advertising

Note: Blocking essential cookies may prevent you from using certain features of our platform, including logging in and making transfers.`
  },
  {
    id: "similar-technologies",
    title: "Similar Technologies",
    content: `In addition to cookies, we may use:

**Local Storage:**
• Stores data in your browser with no expiration
• Used for application state and preferences
• Can be cleared through browser settings

**Session Storage:**
• Stores data for a single browser session
• Automatically cleared when you close the tab
• Used for temporary form data and navigation state

**Pixel Tags / Web Beacons:**
• Small transparent images embedded in pages or emails
• Help us track page views and email opens
• Used for analytics and marketing measurement

**Device Fingerprinting:**
• Collects device characteristics for security purposes
• Helps detect fraud and unauthorized access
• Does not store files on your device`
  },
  {
    id: "third-parties",
    title: "Third-Party Cookies",
    content: `Some cookies on our platform are set by third-party services:

**Analytics Partners:**
• Google Analytics - Website analytics
• Mixpanel - Product analytics
• Hotjar - User experience analysis

**Advertising Partners:**
• Google Ads - Advertising and conversion tracking
• Meta (Facebook/Instagram) - Social advertising
• LinkedIn - B2B advertising

**Security Partners:**
• Cloudflare - DDoS protection and CDN
• reCAPTCHA - Bot detection

These third parties have their own privacy policies governing how they use data. We encourage you to review their policies.`
  },
  {
    id: "updates",
    title: "Updates to This Policy",
    content: `We may update this Cookie Policy periodically to reflect:

• Changes in the cookies we use
• New legal or regulatory requirements
• Improvements to our cookie consent tools

We will notify you of significant changes through our website. The "Last updated" date at the top of this page indicates when the policy was last revised.`
  },
  {
    id: "contact",
    title: "Contact Us",
    content: `If you have questions about our use of cookies:

USI FX Limited
123 Financial Street
London, EC2A 1AB
United Kingdom

Email: privacy@usifx.com
Phone: +44 20 7123 4567

For general privacy inquiries, please see our Privacy Policy.`
  }
];

export default function CookiesPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-24">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span>Legal</span>
              <span>/</span>
              <span className="text-white font-medium">Cookie Policy</span>
            </div>

            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Cookie className="w-8 h-8 text-white" />
            </div>

            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
              Cookie Policy
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Last updated: November 2024
            </p>
          </div>
        </div>

        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Cookie Types Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Types of Cookies We Use</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {cookieTypes.map((type, index) => {
                const Icon = type.icon;
                return (
                  <div key={index} className="bg-white rounded-xl border border-gray-200 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gray-700" />
                      </div>
                      {type.required && (
                        <span className="text-xs bg-[#AE0059]/10 text-[#AE0059] px-2 py-0.5 rounded-full font-medium">
                          Required
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{type.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {type.examples.map((example, idx) => (
                        <span key={idx} className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="mb-12 pb-12 border-b border-gray-200">
              <p className="text-lg text-gray-700 leading-relaxed">
                This Cookie Policy explains how USI FX uses cookies and similar tracking technologies when you visit our website and use our services. It also explains your choices regarding these technologies.
              </p>
            </div>

            {/* Table of Contents */}
            <div className="mb-12 p-6 bg-gray-50 rounded-xl">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Table of Contents</h2>
              <div className="grid md:grid-cols-2 gap-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors"
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </div>

            {/* Sections */}
            <div className="space-y-12">
              {sections.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {section.title}
                  </h2>
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Cookie Details Table */}
            <div className="mt-16" id="cookie-list">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Cookie List</h2>
              <div className="space-y-8">
                {cookieDetails.map((category, idx) => (
                  <div key={idx}>
                    <h3 className="font-semibold text-gray-900 mb-4">{category.category}</h3>

                    {/* Mobile Layout */}
                    <div className="md:hidden space-y-3">
                      {category.cookies.map((cookie, cookieIdx) => (
                        <div key={cookieIdx} className="bg-gray-50 rounded-lg p-4">
                          <div className="font-mono text-sm text-[#AE0059] mb-2">{cookie.name}</div>
                          <p className="text-sm text-gray-700 mb-2">{cookie.purpose}</p>
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Duration: {cookie.duration}</span>
                            <span>Provider: {cookie.provider}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:block overflow-hidden rounded-lg border border-gray-200">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left p-3 font-semibold text-gray-900">Cookie Name</th>
                            <th className="text-left p-3 font-semibold text-gray-900">Purpose</th>
                            <th className="text-left p-3 font-semibold text-gray-900">Duration</th>
                            <th className="text-left p-3 font-semibold text-gray-900">Provider</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {category.cookies.map((cookie, cookieIdx) => (
                            <tr key={cookieIdx}>
                              <td className="p-3 font-mono text-[#AE0059]">{cookie.name}</td>
                              <td className="p-3 text-gray-700">{cookie.purpose}</td>
                              <td className="p-3 text-gray-600">{cookie.duration}</td>
                              <td className="p-3 text-gray-600">{cookie.provider}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Links */}
            <div className="mt-16 pt-12 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Related Policies</h3>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/legal/terms"
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/legal/privacy"
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/contact/contact-us"
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
