'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'
import { Wallet, CreditCard, TrendingUp, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

gsap.registerPlugin(ScrollTrigger)

export default function FeaturesSection() {
    const sectionRef = useRef<HTMLElement>(null)

    const features = [
        {
            icon: Wallet,
            title: 'Receive Money Fast',
            description:
                'Get paid in 40+ currencies with local account details. No waiting, no hassle.',
            stats: '22 currencies available',
            image: '/dashboard-light.png', // Reusing existing asset
            color: 'from-blue-500 to-blue-600',
        },
        {
            icon: CreditCard,
            title: 'Spend Money Abroad',
            description:
                'Use our card to spend in 200+ countries with no hidden fees and real exchange rates.',
            stats: '200+ countries',
            image: null,
            color: 'from-orange-500 to-orange-600',
            mockupColor: '#fda80a',
        },
        {
            icon: TrendingUp,
            title: 'Earn on Your Balance',
            description:
                'Grow your money with competitive interest rates on select currencies. No lock-in.',
            stats: 'EUR, GBP & USD',
            image: null,
            color: 'from-purple-500 to-purple-600',
        },
    ]

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Section heading
            gsap.from('.features-heading', {
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: 'power2.out',
                immediateRender: false,
                scrollTrigger: {
                    trigger: '.features-heading',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            })

            // Feature cards with stagger - set initial state first
            gsap.set('.feature-card', { opacity: 0, y: 100, scale: 0.9 })

            ScrollTrigger.batch('.feature-card', {
                onEnter: (elements) => {
                    gsap.to(elements, {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: 'power3.out',
                    })
                },
                start: 'top 75%',
            })

            // Rotate icons on scroll
            gsap.utils.toArray('.feature-icon').forEach((icon: any) => {
                gsap.to(icon, {
                    rotation: 360,
                    duration: 20,
                    repeat: -1,
                    ease: 'none',
                })
            })
        }, sectionRef)

        return () => {
            ctx.revert()
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <section ref={sectionRef} className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="features-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6">
                        More Than Just Transfers
                    </h2>
                    <p className="text-xl text-gray-600">
                        Everything you need to manage money across borders, all in one account.
                    </p>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="feature-card group bg-white rounded-3xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            {/* Card Content */}
                            <div className="p-8 space-y-6">
                                {/* Icon */}
                                <div
                                    className={`feature-icon w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}>
                                    <feature.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                                </div>

                                {/* Text Content */}
                                <div className="space-y-3">
                                    <h3 className="text-2xl font-bold text-[#1A1A1A]">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>

                                {/* Stats Badge */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#fda80a]/20 rounded-full text-sm font-semibold text-[#3e434b]">
                                    <div className="w-2 h-2 bg-[#fda80a] rounded-full animate-pulse" />
                                    {feature.stats}
                                </div>
                            </div>

                            {/* Visual Mockup Area */}
                            <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                                {feature.mockupColor ? (
                                    // Card mockup
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-40 rounded-2xl shadow-2xl transform rotate-6 group-hover:rotate-0 transition-transform duration-500"
                                        style={{ backgroundColor: feature.mockupColor }}>
                                        <div className="p-6 flex flex-col justify-between h-full text-white">
                                            <div className="flex justify-between items-start">
                                                <div className="text-xs font-medium">GlobalPay</div>
                                                <div className="flex gap-1">
                                                    <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                                                    <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-xs mb-1 opacity-70">Balance</div>
                                                <div className="text-2xl font-bold">€5,263.12</div>
                                            </div>
                                        </div>
                                    </div>
                                ) : feature.image ? (
                                    // Dashboard preview
                                    <img
                                        src={feature.image}
                                        alt={feature.title}
                                        className="absolute inset-0 w-full h-full object-cover scale-150 group-hover:scale-125 transition-transform duration-500"
                                    />
                                ) : (
                                    // Growth chart
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-48 h-32 relative">
                                            <svg viewBox="0 0 200 100" className="w-full h-full">
                                                <path
                                                    d="M 10 80 Q 50 60 80 40 T 190 10"
                                                    fill="none"
                                                    stroke="url(#gradient)"
                                                    strokeWidth="3"
                                                    className="group-hover:stroke-[5] transition-all"
                                                />
                                                <defs>
                                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                        <stop offset="0%" stopColor="#9333ea" />
                                                        <stop offset="100%" stopColor="#c084fc" />
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* CTA Link */}
                            <div className="px-8 pb-8">
                                <Button
                                    variant="ghost"
                                    className="w-full group/btn hover:bg-[#fda80a]/10 text-[#fda80a] font-semibold">
                                    Learn more
                                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center">
                    <Button
                        size="lg"
                        className="bg-gradient-to-r from-[#f98e0e] to-[#ffbc07] hover:from-[#e88005] hover:to-[#f0b300] text-white text-lg px-8 py-6 rounded-full font-semibold shadow-lg hover:shadow-xl">
                        Open an Account
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </div>
        </section>
    )
}
