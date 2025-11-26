'use client'

import { useEffect, useRef, Suspense, lazy } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'
import { CircleFlag } from 'react-circle-flags'

// Lazy load the heavy globe component
const GlobeComponent = lazy(() => import('./globe-component'))

gsap.registerPlugin(ScrollTrigger)

// Animated flag circles data - all in a horizontal line with circular flags
const flagCircles = [
    { countryCode: 'gb', size: 100, speed: 1.2 },
    { countryCode: 'us', size: 90, speed: 0.9 },
    { countryCode: 'eu', size: 110, speed: 1.5 },
    { countryCode: 'ca', size: 85, speed: 1.1 },
    { countryCode: 'au', size: 95, speed: 1.3 },
    { countryCode: 'jp', size: 80, speed: 1.0 },
    { countryCode: 'in', size: 88, speed: 1.4 },
    { countryCode: 'br', size: 92, speed: 0.8 },
]

export default function GlobeSection() {
    const sectionRef = useRef<HTMLElement>(null)

    // GSAP Animations
    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Animate heading
            gsap.from('.globe-heading', {
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.globe-heading',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            })

            // Animate subtext
            gsap.from('.globe-subtext', {
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.globe-subtext',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            })

            // Animate globe
            gsap.to('.globe-container', {
                opacity: 1,
                scale: 1,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.globe-container',
                    start: 'top 75%',
                    toggleActions: 'play none none none',
                },
            })

            // Wait for DOM to be ready before animating flags (like scroll-gallery)
            const timer = setTimeout(() => {
                const flagsContainer = document.querySelector('.flag-scroll-wrapper') as HTMLElement

                if (flagsContainer && sectionRef.current) {
                    // Get the total width of the flags container
                    const containerWidth = flagsContainer.scrollWidth

                    // Start with flags already visible (offset by 50% of container width)
                    // This ensures flags are visible from the start
                    gsap.fromTo(
                        flagsContainer,
                        {
                            x: -containerWidth * 0.3, // Start with 30% already scrolled (flags visible)
                        },
                        {
                            x: -containerWidth * 0.7, // End position (scrolled further left)
                            ease: 'none',
                            force3D: true,
                            scrollTrigger: {
                                trigger: sectionRef.current,
                                start: 'top bottom', // Start when section enters viewport
                                end: 'bottom top', // End when section leaves viewport
                                scrub: 0.5, // Match scroll-gallery scrub value
                                invalidateOnRefresh: true,
                            },
                        }
                    )

                    // Animate individual flag circles - rotation like wheels
                    gsap.utils.toArray<HTMLElement>('.flag-circle').forEach((circle, index) => {
                        const speed = flagCircles[index % flagCircles.length]?.speed || 1

                        gsap.fromTo(
                            circle,
                            {
                                rotation: 0,
                            },
                            {
                                rotation: 360 * speed * 2, // 2 full rotations
                                ease: 'none',
                                force3D: true,
                                scrollTrigger: {
                                    trigger: sectionRef.current,
                                    start: 'top bottom',
                                    end: 'bottom top',
                                    scrub: 0.5,
                                    invalidateOnRefresh: true,
                                },
                            }
                        )
                    })
                }

                // Refresh ScrollTrigger after setup
                ScrollTrigger.refresh()
            }, 100)

            return () => {
                clearTimeout(timer)
            }
        }, sectionRef)

        return () => {
            ctx.revert()
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative py-20 md:py-32 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#AE0059]/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FB9D0C]/10 rounded-full blur-3xl" />
            </div>

            <div className="relative container mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
                    <h2 className="globe-heading text-4xl md:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-tight">
                        GLOBAL REACH,<br />LOCAL EXPERTISE
                    </h2>
                    <p className="globe-subtext text-xl text-gray-600 leading-relaxed">
                        Send money to over 180 countries with the best exchange rates and lightning-fast
                        transfers. Your money, anywhere in the world.
                    </p>
                </div>

                {/* Globe Centered with Animated Background */}
                <div className="relative w-full max-w-7xl mx-auto min-h-[450px] md:min-h-[700px]">
                    {/* Animated Flag Circles Row - Behind Globe - Full Viewport Width */}
                    <div
                        className="flag-circles-container absolute top-[45%] md:top-1/2 pointer-events-none overflow-hidden"
                        style={{
                            zIndex: 0,
                            transform: 'translateY(-50%)',
                            left: '50%',
                            marginLeft: '-50vw',
                            width: '100vw',
                            height: '200px'
                        }}>
                        <div className="flag-scroll-wrapper flex gap-6 items-center" style={{ willChange: 'transform' }}>
                            {/* Repeat flags 20 times for infinite scroll feel (160 flags total) */}
                            {Array.from({ length: 20 }).flatMap(() => flagCircles).map((circle, idx) => {
                                return (
                                    <div
                                        key={idx}
                                        className="flag-circle opacity-60"
                                        style={{
                                            width: circle.size,
                                            height: circle.size,
                                            flexShrink: 0,
                                        }}>
                                        <CircleFlag
                                            countryCode={circle.countryCode}
                                            height={circle.size}
                                        />
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Globe - Lazy loaded */}
                    <Suspense fallback={
                        <div
                            className="globe-container relative"
                            style={{
                                zIndex: 10,
                                opacity: 0,
                                transform: 'scale(0.8)',
                            }}
                        >
                            <div className="w-full max-w-[600px] mx-auto aspect-square flex items-center justify-center">
                                <div className="w-16 h-16 border-4 border-[#AE0059] border-t-transparent rounded-full animate-spin" />
                            </div>
                        </div>
                    }>
                        <GlobeComponent />
                    </Suspense>
                </div>
            </div>
        </section>
    )
}
