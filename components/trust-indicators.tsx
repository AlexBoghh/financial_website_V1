import { Star, Quote, Building2 } from 'lucide-react'
import { Card } from '@/components/ui/card'

export default function TrustIndicatorsSection() {
    const testimonials = [
        {
            company: 'TechCorp Global',
            industry: 'Technology',
            quote: 'GlobalPay has transformed how we manage international payroll. The API integration was seamless, and we\'ve saved 40% on transfer costs.',
            author: 'Sarah Chen',
            role: 'CFO',
            rating: 5,
        },
        {
            company: 'Global Retail Ltd',
            industry: 'Retail',
            quote: 'Processing supplier payments across 15 countries is now effortless. The bulk transfer feature alone saves us 10 hours per week.',
            author: 'Michael Roberts',
            role: 'Finance Director',
            rating: 5,
        },
        {
            company: 'Healthcare Systems Inc',
            industry: 'Healthcare',
            quote: 'Security and compliance were our top concerns. GlobalPay exceeded expectations with their bank-grade protection and full regulatory compliance.',
            author: 'Dr. Emily Watson',
            role: 'Operations Manager',
            rating: 5,
        },
    ]

    const clientLogos = [
        { name: 'TechCorp' },
        { name: 'GlobalRetail' },
        { name: 'HealthSys' },
        { name: 'FinanceHub' },
        { name: 'ManufactureCo' },
        { name: 'EduGlobal' },
        { name: 'LogisticsPlus' },
        { name: 'MediaGroup' },
    ]

    const trustBadges = [
        { label: 'Trustpilot', rating: '4.8/5', reviews: '2,500+' },
        { label: 'G2', rating: '4.7/5', reviews: '850+' },
        { label: 'Capterra', rating: '4.9/5', reviews: '1,200+' },
    ]

    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <div className="text-center space-y-4 mb-16">
                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <Building2 className="size-4" />
                        Trusted by Businesses Worldwide
                    </div>
                    <h2 className="text-4xl font-bold md:text-5xl">
                        Join 500+ Companies
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Businesses around the world trust GlobalPay for their international payment needs.
                        See what our clients have to say.
                    </p>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap justify-center gap-8 mb-16 pb-16 border-b">
                    {trustBadges.map((badge, idx) => (
                        <div key={idx} className="text-center space-y-2">
                            <div className="flex items-center justify-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="size-5 fill-primary text-primary" />
                                ))}
                            </div>
                            <div className="font-bold text-2xl">{badge.rating}</div>
                            <div className="text-sm text-muted-foreground">{badge.label}</div>
                            <div className="text-xs text-muted-foreground">{badge.reviews} reviews</div>
                        </div>
                    ))}
                </div>

                {/* Testimonials Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
                    {testimonials.map((testimonial, idx) => (
                        <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-start gap-3 mb-4">
                                <Quote className="size-8 text-primary flex-shrink-0" />
                                <div className="flex gap-1">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="size-4 fill-primary text-primary" />
                                    ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                            <div className="border-t pt-4">
                                <div className="font-semibold">{testimonial.author}</div>
                                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                                <div className="text-sm font-medium text-primary mt-1">
                                    {testimonial.company} • {testimonial.industry}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Client Logos */}
                <div className="rounded-2xl border bg-card p-8 md:p-12">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-semibold mb-2">Trusted by Leading Companies</h3>
                        <p className="text-muted-foreground">
                            From startups to enterprises, businesses worldwide rely on GlobalPay
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                        {clientLogos.map((logo, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-center p-6 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                            >
                                <div className="text-center">
                                    <div className="size-12 mx-auto mb-2 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Building2 className="size-6 text-primary" />
                                    </div>
                                    <div className="font-semibold text-sm">{logo.name}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-muted-foreground mb-4">
                            Want to see how GlobalPay can work for your business?
                        </p>
                        <a
                            href="/coming-soon"
                            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                        >
                            Read customer case studies
                            <svg
                                className="size-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
