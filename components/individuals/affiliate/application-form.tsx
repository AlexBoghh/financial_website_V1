"use client";

import { useState } from "react";
import { Mail, User, Phone, MessageSquare, Send, CheckCircle, Clock, Users } from "lucide-react";

const benefits = [
  {
    icon: CheckCircle,
    title: "Quick Approval",
    description: "Get approved within 24 hours"
  },
  {
    icon: Users,
    title: "Instant Access",
    description: "Receive your referral code immediately"
  },
  {
    icon: Clock,
    title: "Start Earning",
    description: "Begin referring and earning right away"
  }
];

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Join the Program
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Fill out the form below to become an affiliate and start earning today. It only takes a few minutes.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Benefits & Info */}
            <div className="space-y-8">
              {/* What Happens Next */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">What Happens Next?</h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => {
                    const Icon = benefit.icon;
                    return (
                      <div key={index} className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-[#AE0059]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                          <p className="text-gray-600 text-sm">{benefit.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Key Info */}
              <div className="bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Why Join Our Program?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Free to join with no hidden costs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Unlimited earning potential</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Real-time tracking dashboard</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Dedicated support team</span>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">Questions?</span> Contact our affiliate team at{" "}
                  <a href="mailto:affiliates@usimoney.com" className="text-[#AE0059] hover:underline">
                    affiliates@usimoney.com
                  </a>
                </p>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-200 p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#AE0059] focus:outline-none transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#AE0059] focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                  Contact Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#AE0059] focus:outline-none transition-colors"
                    placeholder="+44 XXXX XXXXXX"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Why do you want to join our affiliate program? (Optional)
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#AE0059] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about yourself and your network..."
                  />
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 w-4 h-4 text-[#AE0059] border-gray-300 rounded focus:ring-[#AE0059]"
                />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  I agree to the <a href="/legal/terms" className="text-[#AE0059] hover:underline">Terms and Conditions</a> and{" "}
                  <a href="/legal/privacy" className="text-[#AE0059] hover:underline">Privacy Policy</a>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all"
              >
                <Send className="w-5 h-5" />
                Submit Application
              </button>

              {/* Help Text */}
              <p className="text-center text-sm text-gray-500 mt-6">
                We'll review your application and send you your unique referral code within 24 hours.
              </p>
            </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
