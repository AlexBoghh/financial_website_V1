"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Send, CreditCard, Users, Building2, Globe, Key, Search, BookOpen, FileCode, CheckCircle, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";

const apiCategories = [
  {
    id: "transfers",
    name: "Transfers",
    icon: Send,
    description: "Send money internationally",
    endpoints: [
      {
        method: "POST",
        path: "/v1/transfers",
        description: "Create a new transfer",
        requiresAuth: true
      },
      {
        method: "GET",
        path: "/v1/transfers/:id",
        description: "Get transfer details",
        requiresAuth: true
      },
      {
        method: "GET",
        path: "/v1/transfers",
        description: "List all transfers",
        requiresAuth: true
      }
    ]
  },
  {
    id: "recipients",
    name: "Recipients",
    icon: Users,
    description: "Manage recipient accounts",
    endpoints: [
      {
        method: "POST",
        path: "/v1/recipients",
        description: "Create a recipient",
        requiresAuth: true
      },
      {
        method: "GET",
        path: "/v1/recipients/:id",
        description: "Get recipient details",
        requiresAuth: true
      },
      {
        method: "PUT",
        path: "/v1/recipients/:id",
        description: "Update recipient",
        requiresAuth: true
      },
      {
        method: "DELETE",
        path: "/v1/recipients/:id",
        description: "Delete recipient",
        requiresAuth: true
      }
    ]
  },
  {
    id: "accounts",
    name: "Accounts",
    icon: CreditCard,
    description: "Multi-currency accounts",
    endpoints: [
      {
        method: "GET",
        path: "/v1/accounts",
        description: "List all accounts",
        requiresAuth: true
      },
      {
        method: "GET",
        path: "/v1/accounts/:id/balance",
        description: "Get account balance",
        requiresAuth: true
      },
      {
        method: "GET",
        path: "/v1/accounts/:id/transactions",
        description: "List account transactions",
        requiresAuth: true
      }
    ]
  },
  {
    id: "exchange",
    name: "Exchange Rates",
    icon: Globe,
    description: "Real-time FX rates",
    endpoints: [
      {
        method: "GET",
        path: "/v1/rates",
        description: "Get current exchange rates",
        requiresAuth: false
      },
      {
        method: "GET",
        path: "/v1/rates/:pair",
        description: "Get specific currency pair rate",
        requiresAuth: false
      }
    ]
  },
  {
    id: "customers",
    name: "Customers",
    icon: Building2,
    description: "End-user management",
    endpoints: [
      {
        method: "POST",
        path: "/v1/customers",
        description: "Create a customer",
        requiresAuth: true
      },
      {
        method: "GET",
        path: "/v1/customers/:id",
        description: "Get customer details",
        requiresAuth: true
      },
      {
        method: "PUT",
        path: "/v1/customers/:id",
        description: "Update customer",
        requiresAuth: true
      }
    ]
  }
];

const exampleRequest = `curl https://api.usifx.com/v1/transfers \\
  -X POST \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 1000,
    "sourceCurrency": "USD",
    "destinationCurrency": "PHP",
    "recipient": {
      "id": "rcpt_abc123"
    },
    "reference": "INV-001"
  }'`;

const exampleResponse = `{
  "id": "txn_xyz789",
  "status": "pending",
  "amount": 1000,
  "sourceCurrency": "USD",
  "destinationCurrency": "PHP",
  "exchangeRate": 56.42,
  "fees": {
    "amount": 5.00,
    "currency": "USD"
  },
  "recipient": {
    "id": "rcpt_abc123",
    "name": "Juan Dela Cruz",
    "accountNumber": "1234567890"
  },
  "estimatedDelivery": "2024-01-15T10:30:00Z",
  "createdAt": "2024-01-15T08:15:00Z"
}`;

export default function APIReferencePage() {
  const [selectedCategory, setSelectedCategory] = useState("transfers");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const currentCategory = apiCategories.find(cat => cat.id === selectedCategory);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <main className="relative min-h-screen bg-white">
      <HeaderLight />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#AE0059] to-[#D84B7F] overflow-hidden py-32">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/70 mb-12">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span>Developers</span>
              <span>/</span>
              <span className="text-white font-medium">API Reference</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              API
              <br />
              <span className="text-white/90">Reference</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Complete documentation for every endpoint in the USI FX API.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Quick Links */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <BookOpen className="w-4 h-4" />
                <span className="font-medium">Quick Links:</span>
              </div>
              <Link href="#authentication" className="text-sm px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-[#AE0059] transition-colors text-gray-700">
                Authentication
              </Link>
              <Link href="#endpoints" className="text-sm px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-[#AE0059] transition-colors text-gray-700">
                Endpoints
              </Link>
              <Link href="#errors" className="text-sm px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-[#AE0059] transition-colors text-gray-700">
                Error Codes
              </Link>
              <Link href="#rate-limits" className="text-sm px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-[#AE0059] transition-colors text-gray-700">
                Rate Limits
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Authentication Section */}
      <section id="authentication" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Authentication
              </h2>
              <p className="text-xl text-gray-600">
                The API uses API keys to authenticate requests. Include your API key in the Authorization header.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-lg flex items-center justify-center">
                    <Key className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">API Keys</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Your API keys carry many privileges, so be sure to keep them secure. Don't share your secret API keys in publicly accessible areas.
                </p>
                <div className="bg-white rounded-lg p-4 border border-gray-200 font-mono text-sm">
                  <div className="flex items-center justify-between">
                    <code className="text-gray-800">sk_test_abc123xyz789...</code>
                    <button
                      onClick={() => copyToClipboard("sk_test_abc123xyz789", "apikey")}
                      className="p-2 hover:bg-gray-100 rounded transition-colors"
                    >
                      {copiedCode === "apikey" ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-lg flex items-center justify-center">
                    <FileCode className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Example Header</h3>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200 relative">
                  <button
                    onClick={() => copyToClipboard("Authorization: Bearer YOUR_API_KEY", "authheader")}
                    className="absolute top-3 right-3 p-2 hover:bg-gray-100 rounded transition-colors"
                  >
                    {copiedCode === "authheader" ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                  <pre className="text-sm text-gray-800 font-mono overflow-x-auto">
                    {`Authorization: Bearer YOUR_API_KEY`}
                  </pre>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  All API requests must be made over HTTPS. Calls made over plain HTTP will fail. API requests without authentication will also fail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Endpoints Section */}
      <section id="endpoints" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                API Endpoints
              </h2>
              <p className="text-xl text-gray-600">
                Browse all available endpoints organized by resource
              </p>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {apiCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      selectedCategory === category.id
                        ? "bg-gradient-to-r from-[#AE0059] to-[#D84B7F] text-white shadow-lg"
                        : "bg-white border border-gray-200 text-gray-700 hover:border-[#AE0059]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {category.name}
                  </button>
                );
              })}
            </div>

            {/* Selected Category Endpoints */}
            {currentCategory && (
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-8 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#AE0059] to-[#D84B7F] rounded-xl flex items-center justify-center flex-shrink-0">
                      <currentCategory.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{currentCategory.name}</h3>
                      <p className="text-gray-600">{currentCategory.description}</p>
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {currentCategory.endpoints.map((endpoint, index) => (
                    <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-3 py-1 rounded-md font-mono text-xs font-bold ${
                              endpoint.method === "GET"
                                ? "bg-blue-100 text-blue-700"
                                : endpoint.method === "POST"
                                ? "bg-green-100 text-green-700"
                                : endpoint.method === "PUT"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {endpoint.method}
                          </span>
                          <code className="text-sm font-mono text-gray-900">{endpoint.path}</code>
                        </div>
                        {endpoint.requiresAuth && (
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <Key className="w-3 h-3" />
                            Auth Required
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{endpoint.description}</p>
                      <Link
                        href={`/developers/api-reference/${currentCategory.id}#${endpoint.path.replace(/\//g, "-")}`}
                        className="inline-flex items-center gap-1 text-sm text-[#AE0059] hover:underline font-medium"
                      >
                        View Details
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Example Request/Response */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Example Request
              </h2>
              <p className="text-xl text-gray-600">
                See how to make your first API call
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Request */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">Request</h3>
                  <button
                    onClick={() => copyToClipboard(exampleRequest, "request")}
                    className="p-2 hover:bg-gray-100 rounded transition-colors"
                  >
                    {copiedCode === "request" ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-600" />
                    )}
                  </button>
                </div>
                <div className="p-6">
                  <pre className="bg-gray-50 text-gray-800 p-4 rounded-lg overflow-x-auto text-xs leading-relaxed border border-gray-200">
                    {exampleRequest}
                  </pre>
                </div>
              </div>

              {/* Response */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">Response</h3>
                  <button
                    onClick={() => copyToClipboard(exampleResponse, "response")}
                    className="p-2 hover:bg-gray-100 rounded transition-colors"
                  >
                    {copiedCode === "response" ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-600" />
                    )}
                  </button>
                </div>
                <div className="p-6">
                  <pre className="bg-gray-50 text-gray-800 p-4 rounded-lg overflow-x-auto text-xs leading-relaxed border border-gray-200">
                    {exampleResponse}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Error Codes */}
      <section id="errors" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Error Codes
              </h2>
              <p className="text-xl text-gray-600">
                Understand API error responses
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { code: "400", title: "Bad Request", description: "The request was invalid or cannot be served" },
                { code: "401", title: "Unauthorized", description: "Authentication credentials were missing or incorrect" },
                { code: "403", title: "Forbidden", description: "The request is understood but refused" },
                { code: "404", title: "Not Found", description: "The resource could not be found" },
                { code: "429", title: "Too Many Requests", description: "Rate limit exceeded" },
                { code: "500", title: "Internal Server Error", description: "Something went wrong on our end" }
              ].map((error) => (
                <div key={error.code} className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-md font-mono text-sm font-bold">
                      {error.code}
                    </span>
                    <h3 className="font-bold text-gray-900">{error.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{error.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rate Limits */}
      <section id="rate-limits" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Rate Limits
              </h2>
              <p className="text-xl text-gray-600">
                API usage limits and best practices
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-black text-[#AE0059] mb-2">100</div>
                  <div className="text-sm text-gray-600">Requests per minute</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black text-[#AE0059] mb-2">10K</div>
                  <div className="text-sm text-gray-600">Requests per hour</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black text-[#AE0059] mb-2">100K</div>
                  <div className="text-sm text-gray-600">Requests per day</div>
                </div>
              </div>
              <div className="pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  Enterprise customers can request higher limits. Contact sales for custom rate limits.
                </p>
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
              Ready to Start Building?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Get your API keys and start integrating global payments today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/developers/get-started">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/developers/guides">
                  View Guides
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
