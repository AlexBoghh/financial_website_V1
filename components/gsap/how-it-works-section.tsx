'use client'

import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'

gsap.registerPlugin(ScrollTrigger)

export default function HowItWorksSection() {
    const sectionRef = useRef<HTMLElement>(null)
    const imageRef = useRef<HTMLImageElement>(null)

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Image parallax and reveal
            gsap.from(imageRef.current, {
                opacity: 0,
                scale: 1.1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: imageRef.current,
                    start: 'top 80%',
                },
            })

            // Subtle parallax on image
            gsap.to(imageRef.current, {
                y: -40,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                },
            })

            // Text content reveal from left
            gsap.from('.how-it-works-heading', {
                opacity: 0,
                x: -60,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.how-it-works-heading',
                    start: 'top 80%',
                },
            })

            // Description and CTA from left with delay
            gsap.from('.how-it-works-content', {
                opacity: 0,
                x: -40,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.how-it-works-content',
                    start: 'top 80%',
                },
            })
        }, sectionRef)

        return () => {
            ctx.revert()
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <section ref={sectionRef} className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
                <img
                    ref={imageRef}
                    className="rounded-lg grayscale w-full h-auto"
                    style={{ willChange: 'transform, opacity' }}
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
                    alt="Business team collaboration"
                    loading="lazy"
                />

                <div className="grid gap-6 md:grid-cols-2 md:gap-12">
                    <h2 className="how-it-works-heading text-4xl font-medium">
                        Simple, powerful tools designed for modern businesses
                    </h2>
                    <div className="how-it-works-content space-y-6">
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
