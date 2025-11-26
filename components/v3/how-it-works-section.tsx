import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function HowItWorksSection() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
                <img
                    className="rounded-lg grayscale w-full h-auto"
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
                    alt="Business team collaboration"
                    loading="lazy"
                />

                <div className="grid gap-6 md:grid-cols-2 md:gap-12">
                    <h2 className="text-4xl font-medium">
                        Simple, powerful tools designed for modern businesses
                    </h2>
                    <div className="space-y-6">
                        <p className="text-muted-foreground leading-relaxed">
                            Our platform brings together everything you need to manage global payments —
                            from instant transfers and real-time tracking to automated compliance and detailed analytics.
                            Get started in minutes and scale your international operations with confidence.
                        </p>

                        <Button
                            asChild
                            variant="default"
                            size="sm"
                            className="gap-1 pr-1.5 bg-primary hover:bg-primary/90">
                            <Link href="/coming-soon">
                                <span>Get Started</span>
                                <ChevronRight className="size-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
