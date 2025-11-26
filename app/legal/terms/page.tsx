"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: `By accessing or using USI FX services, including our website, mobile applications, and APIs, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

These terms apply to all users, including individuals, businesses, and developers who access or use our platform. We reserve the right to update these terms at any time, and continued use of our services constitutes acceptance of any modifications.`
  },
  {
    id: "eligibility",
    title: "2. Eligibility",
    content: `To use USI FX services, you must:

• Be at least 18 years of age
• Have the legal capacity to enter into a binding agreement
• Not be prohibited from using financial services under applicable laws
• Provide accurate and complete registration information
• Not be a resident of a sanctioned country or jurisdiction

Business accounts must be registered by authorized representatives with the legal authority to bind the organization.`
  },
  {
    id: "services",
    title: "3. Our Services",
    content: `USI FX provides international money transfer and payment services, including:

• Cross-border money transfers to 200+ countries
• Multi-currency accounts and wallets
• Currency exchange services
• Business payment solutions
• API access for developers and partners
• Whitelabel platform solutions

We act as an authorized payment institution and are regulated by relevant financial authorities. Our services are subject to transaction limits, verification requirements, and compliance procedures.`
  },
  {
    id: "account",
    title: "4. Account Registration & Security",
    content: `When you create an account with USI FX:

• You must provide accurate, current, and complete information
• You are responsible for maintaining the confidentiality of your login credentials
• You must notify us immediately of any unauthorized access
• You may not share your account with others or create multiple accounts
• We may require identity verification (KYC) before activating certain features

We reserve the right to suspend or terminate accounts that violate these terms or pose security risks.`
  },
  {
    id: "transactions",
    title: "5. Transactions & Transfers",
    content: `When initiating transactions through USI FX:

• You authorize us to process the transfer on your behalf
• Exchange rates are provided at the time of transaction and may fluctuate
• Fees are disclosed before you confirm each transaction
• Transfers are subject to processing times that vary by destination and method
• You are responsible for providing accurate recipient information

Once a transaction is confirmed, it may not be possible to cancel or modify it. Refunds are subject to our refund policy and applicable fees.`
  },
  {
    id: "fees",
    title: "6. Fees & Pricing",
    content: `USI FX charges fees for our services as follows:

• Transfer fees vary based on destination, amount, and payment method
• Exchange rate margins are applied to currency conversions
• Additional fees may apply for expedited transfers or special services
• Business and API users are subject to their contracted pricing

All fees are disclosed before transaction confirmation. We reserve the right to modify our fee structure with reasonable notice. Current pricing is available on our website and within the application.`
  },
  {
    id: "compliance",
    title: "7. Compliance & Prohibited Activities",
    content: `You agree not to use USI FX services for:

• Money laundering, terrorist financing, or other illegal activities
• Transactions involving sanctioned individuals, entities, or countries
• Fraud, scams, or deceptive practices
• Circumventing transaction limits or verification requirements
• Any activity that violates applicable laws or regulations

We are required to comply with anti-money laundering (AML) regulations and may report suspicious activities to relevant authorities. We reserve the right to refuse, delay, or reverse transactions that we suspect may violate these terms or applicable laws.`
  },
  {
    id: "liability",
    title: "8. Limitation of Liability",
    content: `To the maximum extent permitted by law:

• USI FX is not liable for indirect, incidental, or consequential damages
• Our liability is limited to the fees paid for the specific transaction in question
• We are not responsible for delays caused by third parties, banks, or payment networks
• We do not guarantee uninterrupted or error-free service

These limitations do not apply to liability that cannot be excluded under applicable law, including liability for fraud or gross negligence.`
  },
  {
    id: "intellectual-property",
    title: "9. Intellectual Property",
    content: `All content, trademarks, and intellectual property on the USI FX platform are owned by or licensed to USI FX. You may not:

• Copy, modify, or distribute our content without permission
• Use our trademarks or branding without written authorization
• Reverse engineer or attempt to extract source code from our applications
• Create derivative works based on our platform

Limited license is granted to use our services for their intended purpose only.`
  },
  {
    id: "termination",
    title: "10. Termination",
    content: `Either party may terminate this agreement:

• You may close your account at any time through our platform or by contacting support
• We may suspend or terminate your account for violations of these terms
• We may discontinue services with reasonable notice

Upon termination, you remain responsible for any pending transactions and outstanding obligations. We will return any remaining balance in your account, subject to applicable fees and legal requirements.`
  },
  {
    id: "disputes",
    title: "11. Dispute Resolution",
    content: `If you have a complaint or dispute:

• Contact our customer support team first to attempt resolution
• If unresolved, you may escalate to our complaints department
• For regulated services, you may have the right to refer complaints to relevant ombudsman services
• Legal disputes are subject to the jurisdiction specified in these terms

We encourage amicable resolution of disputes before pursuing formal legal action.`
  },
  {
    id: "governing-law",
    title: "12. Governing Law",
    content: `These Terms of Service are governed by the laws of the United Kingdom. Any disputes arising from these terms or your use of our services shall be subject to the exclusive jurisdiction of the courts of England and Wales.

For users in other jurisdictions, local consumer protection laws may provide additional rights that cannot be waived.`
  },
  {
    id: "contact",
    title: "13. Contact Information",
    content: `For questions about these Terms of Service, please contact us:

USI FX Limited
123 Financial Street
London, EC2A 1AB
United Kingdom

Email: legal@usifx.com
Phone: +44 20 7123 4567

Customer Support: support@usifx.com`
  }
];

export default function TermsPage() {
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
              <span className="text-white font-medium">Terms of Service</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
              Terms of Service
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Last updated: November 2024
            </p>
          </div>
        </div>

        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="mb-12 pb-12 border-b border-gray-200">
              <p className="text-lg text-gray-700 leading-relaxed">
                Welcome to USI FX. These Terms of Service ("Terms") govern your access to and use of our international money transfer and payment services. Please read these terms carefully before using our platform.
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

            {/* Related Links */}
            <div className="mt-16 pt-12 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Related Policies</h3>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/legal/privacy"
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/legal/cookies"
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
                >
                  Cookie Policy
                </Link>
                <Link
                  href="/resources/faqs"
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-[#AE0059]/10 hover:text-[#AE0059] transition-colors"
                >
                  FAQs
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
