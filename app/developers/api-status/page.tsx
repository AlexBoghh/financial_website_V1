"use client";

import { HeaderLight } from "@/components/header-light";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertTriangle, XCircle, Activity, Clock, TrendingUp, ExternalLink } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    name: "API Gateway",
    status: "operational",
    uptime: "99.99%",
    responseTime: "45ms"
  },
  {
    name: "Transfers API",
    status: "operational",
    uptime: "99.98%",
    responseTime: "120ms"
  },
  {
    name: "Accounts API",
    status: "operational",
    uptime: "99.97%",
    responseTime: "85ms"
  },
  {
    name: "Exchange Rates API",
    status: "operational",
    uptime: "100%",
    responseTime: "12ms"
  },
  {
    name: "Webhooks",
    status: "operational",
    uptime: "99.95%",
    responseTime: "50ms"
  },
  {
    name: "Authentication",
    status: "operational",
    uptime: "99.99%",
    responseTime: "35ms"
  }
];

const regions = [
  {
    name: "North America",
    location: "US East (Virginia)",
    status: "operational",
    latency: "12ms"
  },
  {
    name: "Europe",
    location: "EU West (Ireland)",
    status: "operational",
    latency: "18ms"
  },
  {
    name: "Asia Pacific",
    location: "AP Southeast (Singapore)",
    status: "operational",
    latency: "25ms"
  },
  {
    name: "Australia",
    location: "AP Southeast (Sydney)",
    status: "operational",
    latency: "30ms"
  }
];

const incidents = [
  {
    date: "2024-01-15",
    time: "14:30 UTC",
    title: "Elevated API Response Times",
    status: "resolved",
    duration: "15 minutes",
    severity: "minor",
    description: "Brief increase in API response times due to traffic spike. All systems returned to normal."
  },
  {
    date: "2024-01-08",
    time: "09:15 UTC",
    title: "Scheduled Maintenance",
    status: "completed",
    duration: "30 minutes",
    severity: "maintenance",
    description: "Planned infrastructure upgrades completed successfully. No customer impact."
  },
  {
    date: "2024-01-03",
    time: "16:45 UTC",
    title: "Webhook Delivery Delays",
    status: "resolved",
    duration: "45 minutes",
    severity: "minor",
    description: "Some webhook events experienced delivery delays. All delayed events were successfully delivered."
  }
];

const metrics = [
  {
    label: "Overall Uptime",
    value: "99.98%",
    period: "Last 30 days",
    icon: TrendingUp,
    color: "text-green-600"
  },
  {
    label: "Average Response Time",
    value: "58ms",
    period: "Last 24 hours",
    icon: Activity,
    color: "text-blue-600"
  },
  {
    label: "Successful Requests",
    value: "99.92%",
    period: "Last 30 days",
    icon: CheckCircle,
    color: "text-green-600"
  },
  {
    label: "Incidents Resolved",
    value: "< 30 min",
    period: "Average MTTR",
    icon: Clock,
    color: "text-purple-600"
  }
];

const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    operational: "bg-green-100 text-green-700 border-green-200",
    degraded: "bg-yellow-100 text-yellow-700 border-yellow-200",
    outage: "bg-red-100 text-red-700 border-red-200",
    resolved: "bg-gray-100 text-gray-700 border-gray-200",
    completed: "bg-blue-100 text-blue-700 border-blue-200"
  };

  const icons = {
    operational: CheckCircle,
    degraded: AlertTriangle,
    outage: XCircle,
    resolved: CheckCircle,
    completed: CheckCircle
  };

  const Icon = icons[status as keyof typeof icons] || CheckCircle;
  const style = styles[status as keyof typeof styles] || styles.operational;

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${style}`}>
      <Icon className="w-3 h-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default function APIStatusPage() {
  const allOperational = services.every(service => service.status === "operational");
  const container = useRef(null);

  useGSAP(() => {
    // Fade in overall status
    gsap.fromTo(".status-banner",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".status-banner",
          start: "top 80%",
        }
      }
    );

    // Staggered service cards
    ScrollTrigger.batch(".service-card", {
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

    // Performance metrics cards
    ScrollTrigger.batch(".metric-card", {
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

    // Regional cards
    ScrollTrigger.batch(".region-card", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, x: -20 },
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

    // Incident cards
    ScrollTrigger.batch(".incident-card", {
      onEnter: (elements) => {
        gsap.fromTo(elements,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      },
      start: "top 85%",
    });
  }, { scope: container });

  // Cleanup on unmount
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
              <span>Developers</span>
              <span>/</span>
              <span className="text-white font-medium">API Status</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              System
              <br />
              <span className="text-white/90">Status</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Real-time status and performance metrics for all USI FX services.
            </p>
          </div>
        </div>

        {/* Decorative gradient blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Overall Status */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="status-banner flex items-center justify-center gap-3 p-6 rounded-xl border border-gray-200 bg-white">
              {allOperational ? (
                <>
                  <CheckCircle className="w-8 h-8 text-green-600" />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">All Systems Operational</h2>
                    <p className="text-sm text-gray-600">All services are running normally</p>
                  </div>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-8 h-8 text-yellow-600" />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Some Services Degraded</h2>
                    <p className="text-sm text-gray-600">We're working to resolve the issues</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Service Status */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Service Status
              </h2>
              <p className="text-xl text-gray-600">
                Real-time status of all API services and components
              </p>
            </div>

            <div className="space-y-4">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="service-card bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-[#AE0059] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <div>
                        <h3 className="font-bold text-gray-900">{service.name}</h3>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                          <span>Uptime: {service.uptime}</span>
                          <span>•</span>
                          <span>Response Time: {service.responseTime}</span>
                        </div>
                      </div>
                    </div>
                    <StatusBadge status={service.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Status */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Regional Performance
              </h2>
              <p className="text-xl text-gray-600">
                API performance across different geographic regions
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {regions.map((region, index) => (
                <div
                  key={index}
                  className="region-card bg-white rounded-xl p-6 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{region.name}</h3>
                      <p className="text-sm text-gray-600">{region.location}</p>
                    </div>
                    <StatusBadge status={region.status} />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Activity className="w-4 h-4" />
                    <span>Latency: {region.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Performance Metrics
              </h2>
              <p className="text-xl text-gray-600">
                Key metrics tracking API reliability and performance
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={index}
                    className="metric-card bg-white rounded-xl p-6 border border-gray-200"
                  >
                    <Icon className="w-8 h-8 text-[#AE0059] mb-4" />
                    <div className="text-3xl font-black text-gray-900 mb-2">{metric.value}</div>
                    <div className="font-bold text-gray-900 mb-1">{metric.label}</div>
                    <div className="text-sm text-gray-600">{metric.period}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Incident History */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Incident History
              </h2>
              <p className="text-xl text-gray-600">
                Recent incidents and maintenance events
              </p>
            </div>

            <div className="space-y-4">
              {incidents.map((incident, index) => (
                <div
                  key={index}
                  className="incident-card bg-white rounded-xl p-6 border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-gray-900">{incident.title}</h3>
                        <StatusBadge status={incident.status} />
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{incident.date}</span>
                        <span>•</span>
                        <span>{incident.time}</span>
                        <span>•</span>
                        <span>Duration: {incident.duration}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{incident.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/developers/incidents/history"
                className="inline-flex items-center gap-2 text-[#AE0059] hover:underline font-semibold"
              >
                View Full Incident History
                <ExternalLink className="w-4 h-4" />
              </Link>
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
              Need Help with Integration?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto">
              Our developer documentation and support team are here to help you build with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#AE0059] hover:bg-gray-100 font-bold text-lg px-8 py-6">
                <Link href="/developers/api-reference">
                  API Documentation
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#AE0059] font-bold text-lg px-8 py-6 transition-colors">
                <Link href="/business/contact-sales">
                  Contact Support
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
