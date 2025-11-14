import { Shield, Lock, FileCheck, Eye, Server, CheckCircle2, Award, Scale } from 'lucide-react'
import { Card } from '@/components/ui/card'

export default function SecurityComplianceSection() {
    const securityFeatures = [
        {
            icon: Shield,
            title: 'Bank-Grade Encryption',
            description: 'AES-256 encryption for all data in transit and at rest. Your financial data is protected with military-grade security.',
        },
        {
            icon: Lock,
            title: '2FA & Biometric Auth',
            description: 'Multi-factor authentication and biometric verification ensure only authorized users access your account.',
        },
        {
            icon: Eye,
            title: 'Fraud Detection',
            description: 'AI-powered fraud monitoring system analyzes transactions in real-time to detect and prevent suspicious activity.',
        },
        {
            icon: Server,
            title: 'SOC 2 Certified',
            description: 'Type II SOC 2 compliance ensuring the highest standards for security, availability, and confidentiality.',
        },
    ]

    const regulations = [
        {
            icon: Scale,
            title: 'FCA Regulated',
            description: 'Authorized and regulated by the UK Financial Conduct Authority (FCA).',
            badge: 'FCA #123456',
        },
        {
            icon: FileCheck,
            title: 'FinCEN Registered',
            description: 'Registered Money Services Business with the US Financial Crimes Enforcement Network.',
            badge: 'MSB',
        },
        {
            icon: Award,
            title: 'PCI DSS Level 1',
            description: 'Highest level of payment card industry data security standards compliance.',
            badge: 'PCI DSS',
        },
        {
            icon: CheckCircle2,
            title: 'GDPR Compliant',
            description: 'Full compliance with EU General Data Protection Regulation for data privacy.',
            badge: 'GDPR',
        },
    ]

    const complianceFeatures = [
        'AML/KYC compliance with automated screening',
        'Complete audit trails for all transactions',
        'Regular third-party security audits',
        'ISO 27001 certified data centers',
        'Segregated client funds protection',
        'PSD2 compliant payment services',
    ]

    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <div className="text-center space-y-4 mb-16">
                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <Shield className="size-4" />
                        Security & Compliance
                    </div>
                    <h2 className="text-4xl font-bold md:text-5xl">
                        Your Money, Secured
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Enterprise-grade security and full regulatory compliance. Your funds and data are protected by the highest industry standards.
                    </p>
                </div>

                {/* Security Features */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
                    {securityFeatures.map((feature, idx) => (
                        <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                                <feature.icon className="size-6" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </Card>
                    ))}
                </div>

                {/* Regulatory Compliance */}
                <div className="rounded-2xl border bg-card p-8 md:p-12 shadow-lg mb-16">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold mb-3">Regulated & Compliant</h3>
                        <p className="text-muted-foreground">
                            Licensed and regulated by major financial authorities worldwide
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {regulations.map((reg, idx) => (
                            <div key={idx} className="text-center space-y-3">
                                <div className="flex justify-center">
                                    <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                                        <reg.icon className="size-8" />
                                    </div>
                                </div>
                                <div className="inline-flex items-center justify-center rounded-full bg-muted px-3 py-1 text-xs font-semibold">
                                    {reg.badge}
                                </div>
                                <h4 className="font-semibold">{reg.title}</h4>
                                <p className="text-sm text-muted-foreground">{reg.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Compliance Checklist */}
                <div className="grid gap-8 lg:grid-cols-2 items-center">
                    <div className="space-y-4">
                        <h3 className="text-3xl font-bold">Complete Compliance Coverage</h3>
                        <p className="text-muted-foreground text-lg">
                            We maintain the highest standards of regulatory compliance and security so you can focus on growing your business.
                        </p>
                        <div className="grid gap-3 mt-6">
                            {complianceFeatures.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className="flex size-6 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                                        <CheckCircle2 className="size-4 text-primary" />
                                    </div>
                                    <span className="text-muted-foreground">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="rounded-2xl border bg-gradient-to-br from-primary/5 via-background to-primary/5 p-8 md:p-12">
                            <div className="space-y-6">
                                <div className="flex items-center justify-between p-4 rounded-lg bg-background border">
                                    <div className="flex items-center gap-3">
                                        <div className="size-3 rounded-full bg-green-500 animate-pulse"></div>
                                        <span className="font-medium">System Status</span>
                                    </div>
                                    <span className="text-sm text-green-600 dark:text-green-400 font-semibold">
                                        All Systems Operational
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Uptime (30 days)</span>
                                        <span className="font-semibold">99.98%</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Security Incidents</span>
                                        <span className="font-semibold text-green-600 dark:text-green-400">0</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Compliance Score</span>
                                        <span className="font-semibold text-primary">100%</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Last Audit</span>
                                        <span className="font-semibold">Jan 2025</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t">
                                    <p className="text-xs text-muted-foreground text-center">
                                        Independently verified by third-party auditors
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
