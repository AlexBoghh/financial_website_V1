'use client'

import { useEffect, useRef, useState } from 'react'
import createGlobe from 'cobe'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'
import { MapPin, Users, Building2, Globe2 } from 'lucide-react'
import { CircleFlag } from 'react-circle-flags'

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
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const sectionRef = useRef<HTMLElement>(null)
    const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

    // Globe animation
    useEffect(() => {
        let phi = 0
        let width = 0
        const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth)
        window.addEventListener('resize', onResize)
        onResize()

        if (!canvasRef.current) return

        const globe = createGlobe(canvasRef.current, {
            devicePixelRatio: 2,
            width: width * 2,
            height: width * 2,
            phi: 0,
            theta: 0.3,
            dark: 0,
            diffuse: 3,
            mapSamples: 16000,
            mapBrightness: 1.2,
            baseColor: [1, 1, 1],
            markerColor: [174 / 255, 0 / 255, 89 / 255], // Brand color #AE0059
            glowColor: [0.8, 0.8, 0.8],
            markers: [
                // Major financial hubs
                { location: [51.5074, -0.1278], size: 0.08 }, // London
                { location: [40.7128, -74.006], size: 0.08 }, // New York
                { location: [35.6762, 139.6503], size: 0.07 }, // Tokyo
                { location: [48.8566, 2.3522], size: 0.06 }, // Paris
                { location: [52.52, 13.405], size: 0.06 }, // Berlin
                { location: [1.3521, 103.8198], size: 0.06 }, // Singapore
                { location: [22.3193, 114.1694], size: 0.06 }, // Hong Kong
                { location: [37.7749, -122.4194], size: 0.06 }, // San Francisco
                { location: [-33.8688, 151.2093], size: 0.06 }, // Sydney
                { location: [55.7558, 37.6173], size: 0.05 }, // Moscow
                { location: [19.076, 72.8777], size: 0.05 }, // Mumbai
                { location: [-23.5505, -46.6333], size: 0.05 }, // São Paulo
            ],
            onRender: (state) => {
                state.phi = phi
                phi += 0.003
                state.width = width * 2
                state.height = width * 2
            },
        })

        setTimeout(() => {
            if (canvasRef.current) {
                canvasRef.current.style.opacity = '1'
            }
        }, 100)

        return () => {
            globe.destroy()
            window.removeEventListener('resize', onResize)
        }
    }, [])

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
            gsap.from('.globe-container', {
                opacity: 0,
                scale: 0.8,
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
                    // Animate from left edge of viewport to right edge
                    gsap.fromTo(
                        flagsContainer,
                        {
                            x: '-100%', // Start fully off-screen left
                        },
                        {
                            x: window.innerWidth, // End fully off-screen right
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
                <div className="relative w-full max-w-7xl mx-auto" style={{ minHeight: '700px' }}>
                    {/* Animated Flag Circles Row - Behind Globe - Full Viewport Width */}
                    <div
                        className="flag-circles-container absolute top-1/2 pointer-events-none overflow-hidden"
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

                    {/* Globe */}
                    <div className="globe-container relative" style={{ zIndex: 10 }}>
                        <div className="w-full max-w-[600px] mx-auto" style={{ aspectRatio: '1' }}>
                            <canvas
                                ref={canvasRef}
                                className="opacity-0 transition-opacity duration-1000"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    aspectRatio: '1',
                                    display: 'block',
                                }}
                            />
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-radial from-[#AE0059]/5 to-transparent rounded-full blur-2xl" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
