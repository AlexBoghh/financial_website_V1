'use client'

import { ArrowRight, Check } from 'lucide-react'
import { Globe } from '@/components/ui/globe'
import { LightRays } from '@/components/ui/light-rays'
import { useEffect, useRef, useState } from 'react'

export default function TransferDemoSection() {
    const [isGlobeVisible, setIsGlobeVisible] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    const features = [
        'Send to 120+ countries instantly',
        'Bank-beating exchange rates',
        'Real-time transfer tracking',
        'Military-grade encryption',
    ]

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsGlobeVisible(true)
                        observer.disconnect()
                    }
                })
            },
            { threshold: 0.1 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <section ref={sectionRef} className="relative py-40 md:py-52 overflow-visible">
            {/* Light Rays Background Effect */}
            <LightRays className="absolute inset-0 opacity-70 dark:opacity-20 -z-10" />

            <div className="mx-auto max-w-7xl px-6 relative">
                {/* Globe - Lazy loaded with optimized performance */}
                {isGlobeVisible && (
                    <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-30 will-change-transform pointer-events-none">
                        <div className="w-[1400px] h-[1400px] [contain:layout_style_paint]">
                            <Globe
                                className="!max-w-none"
                                config={{
                                    width: 800,
                                    height: 800,
                                    onRender: () => {},
                                    devicePixelRatio: 2,
                                    phi: 0,
                                    theta: 0.3,
                                    dark: 0,
                                    diffuse: 0.4,
                                    mapSamples: 16000,
                                    mapBrightness: 1.2,
                                    baseColor: [1, 1, 1],
                                    markerColor: [251 / 255, 58 / 255, 124 / 255],
                                    glowColor: [1, 1, 1],
                                    markers: [
                                        { location: [40.7128, -74.006], size: 0.1 },
                                        { location: [51.5074, -0.1278], size: 0.1 },
                                        { location: [1.3521, 103.8198], size: 0.1 },
                                        { location: [35.6762, 139.6503], size: 0.08 },
                                        { location: [-33.8688, 151.2093], size: 0.08 },
                                    ],
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="max-w-xl space-y-8 relative z-10">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
                            <div className="size-2 rounded-full bg-green-500 animate-pulse" />
                            <span>Live Global Network</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            Global Payments{' '}
                            <span className="block">Made Simple</span>
                        </h2>

                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Transfer money across borders with ease. Our global payment infrastructure connects you to 120+ countries with instant settlements, competitive rates, and bank-level security.
                        </p>
                    </div>

                    {/* Features List */}
                    <div className="space-y-4">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-4 group">
                                <div className="flex size-6 items-center justify-center rounded-full bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                                    <Check className="size-4 text-primary" strokeWidth={2.5} />
                                </div>
                                <span className="text-base font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>

                    <div>
                        <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white hover:opacity-90 transition-opacity font-semibold">
                            Get Started
                            <ArrowRight className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
