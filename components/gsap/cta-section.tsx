'use client'

import { ShimmerButton } from '@/components/ui/shimmer-button'
import { Ripple } from '@/components/ui/ripple'
import { MorphingText } from '@/components/ui/morphing-text'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'

gsap.registerPlugin(ScrollTrigger)

export default function CTASection() {
    const sectionRef = useRef<HTMLElement>(null)
    const morphingWords = ['Transform', 'Simplify', 'Accelerate', 'Scale']

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Staggered entrance animation
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
            })

            tl.from('.cta-badge', {
                opacity: 0,
                scale: 0.9,
                duration: 0.6,
                ease: 'back.out(1.7)',
            })
                .from('.cta-heading', {
                    opacity: 0,
                    y: 40,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power2.out',
                }, '-=0.3')
                .from('.cta-description', {
                    opacity: 0,
                    y: 30,
                    duration: 0.8,
                    ease: 'power2.out',
                }, '-=0.4')
                .from('.cta-buttons', {
                    opacity: 0,
                    y: 30,
                    duration: 0.6,
                    ease: 'power2.out',
                }, '-=0.3')
                .from('.cta-trust-badges', {
                    opacity: 0,
                    y: 20,
                    duration: 0.6,
                    ease: 'power2.out',
                }, '-=0.2')
        }, sectionRef)

        return () => {
            ctx.revert()
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <section ref={sectionRef} className="relative py-32 md:py-40 overflow-hidden">
            {/* Ripple Background */}
            <Ripple mainCircleSize={200} mainCircleOpacity={0.2} numCircles={8} />

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <div className="space-y-8">
                    <div className="cta-badge inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur-sm px-4 py-2 text-sm">
                        <Sparkles className="size-4 text-primary" />
                        <span>Get Started Today</span>
                    </div>

                    <div className="space-y-4">
                        <h2 className="cta-heading text-5xl md:text-6xl font-bold leading-tight">
                            Ready to
                        </h2>
                        <div className="cta-heading">
                            <MorphingText texts={morphingWords} className="text-primary" />
                        </div>
                        <h2 className="cta-heading text-5xl md:text-6xl font-bold leading-tight">
                            Your Global Payments?
                        </h2>
                    </div>

                    <p className="cta-description text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
                        Join 500+ businesses who trust GlobalPay for fast, secure, and cost-effective international transfers.
                        Start sending money globally in minutes.
                    </p>

                    <div className="cta-buttons flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <ShimmerButton
                            className="h-14 px-8 text-lg font-semibold"
                            background="rgb(251, 58, 124)"
                            shimmerColor="#ffffff"
                            shimmerSize="0.1em"
                            shimmerDuration="2s"
                        >
                            <span className="flex items-center gap-2">
                                Start Free Trial
                                <ArrowRight className="size-5" />
                            </span>
                        </ShimmerButton>

                        <button className="h-14 px-8 text-lg font-semibold rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                            Book a Demo
                        </button>
                    </div>

                    <div className="cta-trust-badges pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            ✓ No setup fees
                        </div>
                        <div className="flex items-center gap-2">
                            ✓ No hidden charges
                        </div>
                        <div className="flex items-center gap-2">
                            ✓ Cancel anytime
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
