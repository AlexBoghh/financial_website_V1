'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LightRays } from '@/components/ui/light-rays'

export default function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Light Rays Background */}
            <LightRays className="absolute inset-0 opacity-50 dark:opacity-20 -z-10" />

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center">
                <div className="space-y-8">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur-sm px-4 py-2 text-sm">
                        <div className="size-2 rounded-full bg-green-500 animate-pulse" />
                        <span>Trusted by 500+ Global Businesses</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-5xl mx-auto">
                        Send Money Globally,
                        <span className="block text-primary">Instantly & Securely</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-muted-foreground text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
                        Transfer money to 120+ countries with bank-beating rates, real-time tracking,
                        and military-grade security. Zero hidden fees.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <Button size="lg" className="h-14 px-8 text-lg font-semibold gap-2 bg-primary hover:bg-primary/90">
                            Get Started Free
                            <ArrowRight className="size-5" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="h-14 px-8 text-lg font-semibold border-2"
                        >
                            See How It Works
                        </Button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="pt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            ✓ No setup fees
                        </div>
                        <div className="flex items-center gap-2">
                            ✓ Bank-level security
                        </div>
                        <div className="flex items-center gap-2">
                            ✓ 24/7 support
                        </div>
                        <div className="flex items-center gap-2">
                            ✓ Instant transfers
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>
    )
}
