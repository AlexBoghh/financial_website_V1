'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { HeroHeader } from '../header'
import LogoCloud from '@/components/logo-cloud'
import gsap from 'gsap'
import { createEntranceTimeline, prefersReducedMotion } from '@/lib/gsap-utils'

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null)
    const headingRef = useRef<HTMLHeadingElement>(null)
    const descriptionRef = useRef<HTMLParagraphElement>(null)
    const buttonsRef = useRef<HTMLDivElement>(null)
    const dashboardRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Skip animations if user prefers reduced motion
        if (prefersReducedMotion()) {
            return
        }

        const ctx = gsap.context(() => {
            // Create entrance timeline with GSAP
            const tl = gsap.timeline({
                defaults: {
                    ease: 'power2.out',
                },
            })

            // Animate heading characters one by one
            if (headingRef.current) {
                const chars = headingRef.current.textContent?.split('') || []
                headingRef.current.innerHTML = chars
                    .map((char) => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
                    .join('')

                tl.from(headingRef.current.children, {
                    opacity: 0,
                    y: 20,
                    filter: 'blur(8px)',
                    duration: 0.05,
                    stagger: 0.03,
                    ease: 'power2.out',
                })
            }

            // Description fades in
            tl.from(
                descriptionRef.current,
                {
                    opacity: 0,
                    y: 20,
                    filter: 'blur(8px)',
                    duration: 0.8,
                },
                '-=0.4' // Start slightly before heading finishes
            )

            // Buttons with elastic bounce
            tl.from(
                buttonsRef.current?.children || [],
                {
                    opacity: 0,
                    scale: 0.9,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'back.out(1.7)',
                },
                '-=0.3'
            )

            // Dashboard image with smooth entrance
            tl.from(
                dashboardRef.current,
                {
                    opacity: 0,
                    y: 60,
                    scale: 0.95,
                    filter: 'blur(20px)',
                    duration: 1.2,
                    ease: 'power3.out',
                    clearProps: 'all',
                },
                '-=0.5'
            )
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <>
            <HeroHeader />
            <main className="overflow-hidden" ref={containerRef}>
                <div
                    aria-hidden
                    className="absolute inset-0 isolate hidden contain-strict lg:block">
                    <div className="w-140 h-320 -translate-y-87.5 absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
                    <div className="h-320 absolute left-0 top-0 w-60 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
                    <div className="h-320 -translate-y-87.5 absolute left-0 top-0 w-60 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
                </div>
                <section>
                    <div className="relative pt-24">
                        <div className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"></div>
                        <div className="mx-auto max-w-5xl px-6">
                            <div className="sm:mx-auto lg:mr-auto lg:mt-0">
                                <h1
                                    ref={headingRef}
                                    className="mt-8 max-w-2xl text-balance text-5xl font-bold md:text-6xl lg:mt-16"
                                    style={{ willChange: 'transform, opacity' }}>
                                    Pay Anyone, Anywhere.
                                </h1>
                                <p
                                    ref={descriptionRef}
                                    className="mt-8 max-w-2xl text-pretty text-xl text-muted-foreground"
                                    style={{ willChange: 'transform, opacity' }}>
                                    Global payouts platform for modern businesses. 200+ countries. 120+
                                    currencies. 0 transaction fees.
                                </p>

                                <div
                                    ref={buttonsRef}
                                    className="mt-12 flex items-center gap-2"
                                    style={{ willChange: 'transform, opacity' }}>
                                    <div className="bg-foreground/10 rounded-[calc(var(--radius-xl)+0.125rem)] border p-0.5">
                                        <Button
                                            asChild
                                            size="lg"
                                            className="rounded-xl px-5 text-base">
                                            <Link href="#link">
                                                <span className="text-nowrap">Contact Sales</span>
                                            </Link>
                                        </Button>
                                    </div>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="ghost"
                                        className="h-10.5 rounded-xl px-5 text-base">
                                        <Link href="#link">
                                            <span className="text-nowrap">View API Docs</span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div
                            ref={dashboardRef}
                            className="mask-b-from-55% relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-20"
                            style={{ willChange: 'transform, opacity' }}>
                            <div className="inset-shadow-2xs ring-background dark:inset-shadow-white/20 bg-background relative mx-auto max-w-5xl overflow-hidden rounded-2xl border p-4 shadow-lg shadow-zinc-950/15 ring-1">
                                <Image
                                    className="bg-background aspect-15/8 relative hidden rounded-2xl dark:block"
                                    src="/dashboard-dark.png"
                                    alt="GlobalPay Dashboard"
                                    width="2700"
                                    height="1440"
                                    priority
                                />
                                <Image
                                    className="z-2 border-border/25 aspect-15/8 relative rounded-2xl border dark:hidden"
                                    src="/dashboard-light.png"
                                    alt="GlobalPay Dashboard"
                                    width="2700"
                                    height="1440"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </section>
                <LogoCloud />
            </main>
        </>
    )
}
