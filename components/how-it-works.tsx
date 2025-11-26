import { UserPlus, Wallet, Send } from 'lucide-react'

export default function HowItWorksSection() {
    const steps = [
        {
            number: '01',
            icon: UserPlus,
            title: 'Sign Up',
            description: 'Create your free account in minutes. No hidden fees, no commitments.',
        },
        {
            number: '02',
            icon: Wallet,
            title: 'Add Money',
            description: 'Fund your account via bank transfer, card, or local payment methods.',
        },
        {
            number: '03',
            icon: Send,
            title: 'Send Globally',
            description: 'Pay anyone in 200+ countries instantly with real exchange rates.',
        },
    ]

    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-4xl font-bold md:text-5xl">How It Works</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Send money globally in three simple steps. No complexity, no hassle.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {steps.map((step, idx) => (
                        <div
                            key={idx}
                            className="group relative">
                            <div className="rounded-2xl border bg-card p-8 transition-all hover:shadow-xl hover:border-primary/50">
                                <div className="mb-6 flex items-center gap-4">
                                    <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                                        <step.icon className="size-8" />
                                    </div>
                                    <span className="text-5xl font-bold text-muted-foreground/20">
                                        {step.number}
                                    </span>
                                </div>
                                <h3 className="mb-3 text-2xl font-semibold">{step.title}</h3>
                                <p className="text-muted-foreground">{step.description}</p>
                            </div>
                            {idx < steps.length - 1 && (
                                <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 md:block">
                                    <div className="flex size-8 items-center justify-center rounded-full border bg-background">
                                        <svg
                                            className="size-4 text-muted-foreground"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-muted-foreground">
                        Ready to get started?{' '}
                        <a href="/coming-soon" className="text-primary hover:underline font-medium">
                            Create your free account
                        </a>
                    </p>
                </div>
            </div>
        </section>
    )
}
