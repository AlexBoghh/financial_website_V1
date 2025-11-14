'use client'

import WorldMap from '@/components/ui/world-map'
import { AvatarCircles } from '@/components/ui/avatar-circles'
import { MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'

gsap.registerPlugin(ScrollTrigger)

export default function GlobalCoverageSection() {
    const sectionRef = useRef<HTMLElement>(null)
    const transferRoutes = [
        { start: { lat: 40.7128, lng: -74.006 }, end: { lat: 19.076, lng: 72.8777 } },    // USA → India
        { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 24.8607, lng: 67.0011 } },   // UK → Pakistan
        { start: { lat: 50.8503, lng: 4.3517 }, end: { lat: 14.5995, lng: 120.9842 } },   // EU → Philippines
        { start: { lat: 43.6532, lng: -79.3832 }, end: { lat: 23.8103, lng: 90.4125 } },  // Canada → Bangladesh
        { start: { lat: -33.8688, lng: 151.2093 }, end: { lat: 10.8231, lng: 106.6297 } }, // Australia → Vietnam
        { start: { lat: 25.2048, lng: 55.2708 }, end: { lat: 30.0444, lng: 31.2357 } },   // UAE → Egypt
    ]

    const avatarUrls = [
        { imageUrl: 'https://avatars.githubusercontent.com/u/16860528', profileUrl: '#' },
        { imageUrl: 'https://avatars.githubusercontent.com/u/20110627', profileUrl: '#' },
        { imageUrl: 'https://avatars.githubusercontent.com/u/106103625', profileUrl: '#' },
        { imageUrl: 'https://avatars.githubusercontent.com/u/59228569', profileUrl: '#' },
    ]

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Animate badge
            gsap.from('.global-badge', {
                opacity: 0,
                scale: 0.9,
                duration: 0.6,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: '.global-badge',
                    start: 'top 85%',
                },
            })

            // Animate heading
            gsap.from('.global-heading', {
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.global-heading',
                    start: 'top 85%',
                },
            })

            // Animate description
            gsap.from('.global-description', {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.global-description',
                    start: 'top 85%',
                },
            })

            // Animate avatars with elastic effect
            gsap.from('.global-avatars', {
                opacity: 0,
                scale: 0.8,
                duration: 0.8,
                ease: 'elastic.out(1, 0.5)',
                scrollTrigger: {
                    trigger: '.global-avatars',
                    start: 'top 85%',
                },
            })

            // Animate CTA
            gsap.from('.global-cta', {
                opacity: 0,
                x: -30,
                duration: 0.6,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.global-cta',
                    start: 'top 85%',
                },
            })

            // Animate world map with scale
            gsap.from('.global-map', {
                opacity: 0,
                scale: 0.9,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.global-map',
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
        <section ref={sectionRef} className="py-20 md:py-32 bg-muted/30">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Content - Left Side */}
                    <div className="space-y-8">
                        <div className="space-y-6">
                            <div className="global-badge inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur-sm px-4 py-2 text-sm">
                                <MapPin className="size-4" style={{ color: '#FB3A7C' }} />
                                <span>Global Network</span>
                            </div>

                            <h2 className="global-heading text-4xl font-bold md:text-5xl">
                                Your Money, Anywhere in the World
                            </h2>

                            <p className="global-description text-muted-foreground text-lg leading-relaxed">
                                Experience seamless cross-border payments with our extensive global network.
                                Send money to 120+ countries with real-time tracking, instant settlements, and competitive exchange rates that save you money on every transfer.
                            </p>
                        </div>

                        {/* Avatar Circles with Social Proof */}
                        <div className="global-avatars flex items-center gap-4">
                            <AvatarCircles numPeople={500} avatarUrls={avatarUrls} />
                            <div className="text-sm text-muted-foreground">
                                <span className="font-semibold text-foreground">500+ businesses</span> sending payments globally
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="global-cta">
                            <Button className="gap-2" style={{ backgroundColor: '#FB3A7C' }}>
                                View Coverage
                                <ArrowRight className="size-4" />
                            </Button>
                        </div>
                    </div>

                    {/* WorldMap - Right Side */}
                    <div className="global-map w-full">
                        <WorldMap dots={transferRoutes} lineColor="#FB3A7C" />
                    </div>
                </div>
            </div>
        </section>
    )
}
