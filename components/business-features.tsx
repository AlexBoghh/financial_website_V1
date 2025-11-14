import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, Code2, Users, FileText, BarChart3, Headphones, ArrowRightLeft, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function BusinessFeaturesSection() {
    const features = [
        {
            icon: Code2,
            title: 'API Integration',
            description: 'Seamlessly integrate with your existing treasury and ERP systems. Full REST API documentation and dedicated technical support.',
        },
        {
            icon: ArrowRightLeft,
            title: 'Bulk Transfers',
            description: 'Process hundreds of payments simultaneously. Perfect for payroll, supplier payments, and mass disbursements.',
        },
        {
            icon: Users,
            title: 'Multi-User Access',
            description: 'Role-based permissions for your team. Segregate duties with maker-checker workflows and approval hierarchies.',
        },
        {
            icon: FileText,
            title: 'Invoice Payments',
            description: 'Pay international invoices directly. Upload, approve, and track all supplier payments in one dashboard.',
        },
        {
            icon: BarChart3,
            title: 'Advanced Analytics',
            description: 'Real-time reporting and insights. Export data, track spending patterns, and forecast FX exposure.',
        },
        {
            icon: Headphones,
            title: 'Dedicated Support',
            description: 'Priority 24/7 support with a dedicated account manager. Direct line to our enterprise team.',
        },
    ]

    return (
        <section className="py-16 md:py-32 bg-gradient-to-b from-background to-muted/20">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <div className="text-center space-y-4 mb-4">
                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <Building2 className="size-4" />
                        Built for Business
                    </div>
                    <h2 className="text-4xl font-bold md:text-5xl">
                        Enterprise-Grade Payment Solutions
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Everything your finance team needs to manage global payments efficiently.
                        Automate workflows, reduce costs, and maintain complete control.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-16">
                    {features.map((feature, idx) => (
                        <Card key={idx} className="group relative hover:shadow-xl transition-all duration-300 hover:border-primary/50">
                            <CardHeader>
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                        <feature.icon className="size-6" />
                                    </div>
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Stats Banner */}
                <div className="mt-20 grid gap-8 md:grid-cols-3 text-center">
                    <div className="space-y-2">
                        <div className="text-4xl md:text-5xl font-bold text-primary">99.9%</div>
                        <p className="text-muted-foreground">Uptime SLA</p>
                    </div>
                    <div className="space-y-2">
                        <div className="text-4xl md:text-5xl font-bold text-primary">&lt;2hr</div>
                        <p className="text-muted-foreground">Average Response Time</p>
                    </div>
                    <div className="space-y-2">
                        <div className="text-4xl md:text-5xl font-bold text-primary">500+</div>
                        <p className="text-muted-foreground">Enterprise Clients</p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-16 rounded-2xl border bg-card p-8 md:p-12 text-center shadow-lg">
                    <div className="mx-auto max-w-2xl space-y-6">
                        <h3 className="text-3xl font-bold">Ready to scale your global payments?</h3>
                        <p className="text-muted-foreground text-lg">
                            Join 500+ businesses that trust GlobalPay for their international payment needs.
                            Get custom pricing and dedicated onboarding.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="h-12 text-base px-8">
                                <Clock className="mr-2 size-5" />
                                Book a Demo
                            </Button>
                            <Button size="lg" variant="outline" className="h-12 text-base px-8">
                                Talk to Sales
                            </Button>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Free onboarding • No setup fees • Cancel anytime
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
