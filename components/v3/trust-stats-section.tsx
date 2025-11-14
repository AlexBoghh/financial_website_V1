import { Ripple } from '@/components/ui/ripple'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Building2, Globe, Shield, Zap } from 'lucide-react'
import { ReactNode } from 'react'

const CardDecorator = ({ children }: { children: ReactNode }) => (
    <div className="mask-radial-from-40% mask-radial-to-60% relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-zinc-950)10%,transparent)] group-hover:[--color-border:color-mix(in_oklab,oklch(0.65_0.24_345)30%,transparent)] dark:[--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] dark:group-hover:[--color-border:color-mix(in_oklab,oklch(0.65_0.24_345)40%,transparent)]">
        <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px] dark:opacity-50"
        />

        <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t border-primary/20 group-hover:border-primary/40 transition-colors">{children}</div>
    </div>
)

export default function TrustStatsSection() {
    const stats = [
        {
            icon: Building2,
            value: '500+',
            label: 'Global Businesses',
            description: 'Companies trust our platform',
        },
        {
            icon: Globe,
            value: '120+',
            label: 'Countries Served',
            description: 'Worldwide payment network',
        },
        {
            icon: Shield,
            value: '99.9%',
            label: 'Uptime SLA',
            description: 'Enterprise reliability',
        },
        {
            icon: Zap,
            value: '<1s',
            label: 'Processing Time',
            description: 'Lightning-fast transfers',
        },
    ]

    return (
        <section className="relative py-20 md:py-32 overflow-x-hidden">
            {/* Ripple Background */}
            <Ripple mainCircleSize={150} mainCircleOpacity={0.15} numCircles={6} />

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6">
                <div className="text-center space-y-6 mb-16">
                    <div className="inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur-sm px-4 py-2 text-sm">
                        <Shield className="size-4 text-primary" />
                        <span>Trusted by businesses worldwide</span>
                    </div>
                    <h2 className="text-4xl font-bold md:text-5xl">
                        Trusted by Businesses Worldwide
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                        Join hundreds of businesses that trust GlobalPay for secure, fast, and compliant international payments. Our proven track record speaks for itself.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 *:text-center">
                    {stats.map((stat, idx) => (
                        <Card key={idx} className="group shadow-zinc-950/5 hover:border-primary/30 transition-colors">
                            <CardHeader className="pb-3">
                                <CardDecorator>
                                    <stat.icon className="size-6 text-primary/70 group-hover:text-primary transition-colors" aria-hidden />
                                </CardDecorator>

                                <div className="mt-6 text-4xl font-bold group-hover:text-primary transition-colors">{stat.value}</div>
                                <h3 className="font-semibold">{stat.label}</h3>
                            </CardHeader>

                            <CardContent>
                                <p className="text-sm text-muted-foreground">{stat.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
