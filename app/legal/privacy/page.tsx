"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Shield, Eye, Lock, Database, Globe, UserCheck } from "lucide-react";

const highlights = [
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Your data is protected with 256-bit encryption"
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "We're clear about what data we collect and why"
  },
  {
    icon: Lock,
    title: "Your Control",
    description: "Manage your privacy settings anytime"
  },
  {
    icon: UserCheck,
    title: "GDPR Compliant",
    description: "We respect your data protection rights"
  }
];

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    content: `We collect information to provide and improve our services. This includes:

**Information You Provide:**
• Account registration details (name, email, phone number, address)
• Identity verification documents (passport, ID card, proof of address)
• Payment information (bank account details, card information)
• Transaction details (recipients, amounts, purposes)
• Communications with our support team

**Information We Collect Automatically:**
• Device information (IP address, browser type, operating system)
• Usage data (pages visited, features used, time spent)
• Location data (country, region - for compliance purposes)
• Cookies and similar tracking technologies

**Information From Third Parties:**
• Identity verification services
• Fraud prevention databases
• Credit reference agencies (for business accounts)
• Banking partners (transaction confirmations)`
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    content: `We use your information for the following purposes:

**Service Delivery:**
• Processing your money transfers and payments
• Verifying your identity and preventing fraud
• Communicating about your transactions and account
• Providing customer support

**Legal & Compliance:**
• Complying with anti-money laundering (AML) regulations
• Meeting know-your-customer (KYC) requirements
• Reporting to regulatory authorities as required
• Detecting and preventing fraudulent activities

**Service Improvement:**
• Analyzing usage patterns to improve our platform
• Developing new features and services
• Personalizing your experience
• Conducting research and analytics

**Marketing (with your consent):**
• Sending promotional offers and updates
• Sharing relevant product information
• Conducting surveys and feedback requests`
  },
  {
    id: "data-sharing",
    title: "3. How We Share Your Information",
    content: `We share your information only when necessary:

**Service Providers:**
• Payment processors and banking partners
• Identity verification providers
• Cloud hosting and infrastructure providers
• Customer support tools

**Legal Requirements:**
• Regulatory authorities and government agencies
• Law enforcement when legally required
• Courts in response to valid legal process

**Business Transfers:**
• In connection with mergers, acquisitions, or asset sales
• With your data protection rights preserved

**With Your Consent:**
• When you explicitly authorize sharing
• For purposes you've agreed to

We never sell your personal information to third parties for marketing purposes.`
  },
  {
    id: "data-retention",
    title: "4. Data Retention",
    content: `We retain your information for as long as necessary to:

• Provide our services to you
• Comply with legal obligations (typically 5-7 years for financial records)
• Resolve disputes and enforce agreements
• Meet regulatory requirements

**Retention Periods:**
• Transaction records: 7 years (legal requirement)
• Identity documents: Duration of account + 5 years
• Marketing preferences: Until you opt out
• Usage analytics: 2 years (anonymized)

When retention periods expire, we securely delete or anonymize your data.`
  },
  {
    id: "your-rights",
    title: "5. Your Rights",
    content: `Under data protection laws, you have the following rights:

**Access:** Request a copy of your personal data
**Rectification:** Correct inaccurate or incomplete data
**Erasure:** Request deletion of your data (subject to legal obligations)
**Restriction:** Limit how we process your data
**Portability:** Receive your data in a portable format
**Objection:** Object to certain processing activities
**Withdraw Consent:** Revoke previously given consent

To exercise these rights, contact us at privacy@usifx.com. We will respond within 30 days.

Note: Some requests may be limited by our legal obligations to retain certain financial records.`
  },
  {
    id: "security",
    title: "6. Data Security",
    content: `We implement comprehensive security measures to protect your data:

**Technical Safeguards:**
• 256-bit SSL/TLS encryption for all data transmission
• AES-256 encryption for data at rest
• Multi-factor authentication
• Regular security audits and penetration testing

**Organizational Measures:**
• Employee background checks and training
• Access controls and need-to-know principles
• Incident response procedures
• Regular security awareness programs

**Infrastructure:**
• Secure, certified data centers
• Redundant systems and backups
• 24/7 monitoring and threat detection

In the event of a data breach, we will notify affected users and relevant authorities as required by law.`
  },
  {
    id: "international-transfers",
    title: "7. International Data Transfers",
    content: `As a global service, we may transfer your data internationally:

**Transfer Mechanisms:**
• Standard Contractual Clauses (SCCs) approved by the EU
• Adequacy decisions where applicable
• Your explicit consent for specific transfers

**Safeguards:**
• All international partners are contractually bound to protect your data
• We ensure equivalent protection regardless of location
• Data is primarily stored in the UK and EU

We only transfer data to countries or organizations that provide adequate protection.`
  },
  {
    id: "cookies",
    title: "8. Cookies & Tracking",
    content: `We use cookies and similar technologies to:

• Remember your preferences and settings
• Keep you logged in securely
• Analyze how you use our platform
• Prevent fraud and enhance security

**Types of Cookies:**
• Essential: Required for basic functionality
• Functional: Remember your preferences
• Analytics: Help us understand usage patterns
• Marketing: Deliver relevant advertisements

You can manage cookie preferences in your browser settings or through our cookie consent tool. For more details, see our Cookie Policy.`
  },
  {
    id: "children",
    title: "9. Children's Privacy",
    content: `Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children.

If we become aware that we have collected data from a child, we will take steps to delete it promptly. If you believe we may have collected information from a child, please contact us immediately.`
  },
  {
    id: "changes",
    title: "10. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect:

• Changes in our services or practices
• Legal or regulatory requirements
• Feedback from users and stakeholders

We will notify you of significant changes via:
• Email notification
• Prominent notice on our website
• In-app notification

Continued use of our services after changes constitutes acceptance of the updated policy.`
  },
  {
    id: "contact",
    title: "11. Contact Us",
    content: `For privacy-related questions or to exercise your rights:

**Data Protection Officer**
USI FX Limited
123 Financial Street
London, EC2A 1AB
United Kingdom

Email: privacy@usifx.com
Phone: +44 20 7123 4567

**Supervisory Authority**
If you're unsatisfied with our response, you may contact:
Information Commissioner's Office (ICO)
www.ico.org.uk

For EU residents: Your local data protection authority`
  }
];

export default function PrivacyPage() {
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
              <span className="text-white font-medium">Privacy Policy</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Last updated: November 2024
            </p>
          </div>
        </div>

        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Privacy Highlights */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="text-center p-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
                      <Icon className="w-6 h-6 text-[#AE0059]" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-600">{item.description}</p>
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
                At USI FX, we take your privacy seriously. This Privacy Policy explains how we collect, use, share, and protect your personal information when you use our international money transfer and payment services.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                We are committed to transparency and giving you control over your data. This policy applies to all USI FX services, including our website, mobile apps, and APIs.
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
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line prose prose-gray max-w-none">
                    {section.content}
                  </div>
                </div>
              ))}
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
                  href="/legal/cookies"
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
                >
                  Cookie Policy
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
