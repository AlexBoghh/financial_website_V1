'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'
import { Check, TrendingDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ComparisonSection() {
    const sectionRef = useRef<HTMLElement>(null)

    const providers = [
        {
            name: 'GlobalPay',
            logo: 'GP',
            highlighted: true,
            amountReceived: 1144.75,
            exchangeRate: 1.14475,
            fees: 6.21,
            totalCost: 6.21,
            savings: 'Save 62.74 EUR',
        },
        {
            name: 'Traditional Bank',
            logo: 'ING',
            highlighted: false,
            amountReceived: 1124.98,
            exchangeRate: 1.14211,
            fees: 15.0,
            totalCost: 35.0,
        },
        {
            name: 'PayPal',
            logo: 'PP',
            highlighted: false,
            amountReceived: 1101.71,
            exchangeRate: 1.10613,
            fees: 3.99,
            totalCost: 43.73,
        },
        {
            name: 'Western Union',
            logo: 'WU',
            highlighted: false,
            amountReceived: 1105.18,
            exchangeRate: 1.14871,
            fees: 37.9,
            totalCost: 40.67,
        },
    ]

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Animate heading
            gsap.from('.comparison-heading', {
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: 'power2.out',
                immediateRender: false,
                scrollTrigger: {
                    trigger: '.comparison-heading',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            })

            // Animate subtext
            gsap.from('.comparison-subtext', {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: 'power2.out',
                immediateRender: false,
                scrollTrigger: {
                    trigger: '.comparison-subtext',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            })

            // Stagger animate provider cards
            gsap.set('.provider-card', { opacity: 0, y: 80, scale: 0.95 })

            ScrollTrigger.batch('.provider-card', {
                onEnter: (elements) => {
                    gsap.to(elements, {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'power3.out',
                    })
                },
                start: 'top 80%',
            })

            // Pulse effect on highlighted card
            gsap.to('.highlighted-card', {
                boxShadow: '0 0 30px rgba(253, 168, 10, 0.4)',
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            })
        }, sectionRef)

        return () => {
            ctx.revert()
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <section ref={sectionRef} className="py-20 md:py-32 bg-[#F8F9FA]">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
                    <h2 className="comparison-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
                        NO HIDDEN FEES
                    </h2>
                    <p className="comparison-subtext text-xl text-gray-600 leading-relaxed">
                        Banks and other providers often inflate their exchange rates to make more
                        profit. We don't. We show you the real mid-market rate, so you always know
                        what you're paying.
                    </p>
                </div>

                {/* Comparison Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {providers.map((provider, idx) => (
                        <div
                            key={idx}
                            className={`provider-card relative overflow-hidden ${
                                provider.highlighted
                                    ? 'highlighted-card bg-gradient-to-br from-[#AE0059] via-[#D84B7F] to-[#FB9D0C]'
                                    : 'bg-white border-2 border-gray-200'
                            } rounded-3xl p-6 transition-all hover:shadow-2xl ${
                                provider.highlighted ? 'transform hover:scale-105 shadow-2xl' : 'hover:-translate-y-2'
                            }`}>
                            {/* Provider Header */}
                            <div className="flex items-center gap-3 mb-6">
                                <div
                                    className={`w-14 h-14 rounded-xl flex items-center justify-center font-black text-base shadow-md ${
                                        provider.highlighted
                                            ? 'bg-white text-[#AE0059]'
                                            : 'bg-gray-100 text-gray-700'
                                    }`}>
                                    {provider.logo}
                                </div>
                                <div className="flex-1">
                                    <div className={`font-black text-lg ${provider.highlighted ? 'text-white' : 'text-[#1A1A1A]'}`}>
                                        {provider.name}
                                    </div>
                                    {provider.highlighted && (
                                        <div className="flex items-center gap-1 text-xs text-white/90 font-bold">
                                            <Check className="w-4 h-4" strokeWidth={3} />
                                            <span>Best Rate</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Amount Received */}
                            <div className="space-y-4 mb-6">
                                <div>
                                    <div className={`text-sm mb-1 font-medium ${
                                        provider.highlighted ? 'text-white/90' : 'text-gray-600'
                                    }`}>
                                        Recipient receives
                                    </div>
                                    <div
                                        className={`text-3xl font-black ${
                                            provider.highlighted
                                                ? 'text-white'
                                                : 'text-[#1A1A1A]'
                                        }`}>
                                        {provider.amountReceived.toFixed(2)}{' '}
                                        <span className="text-xl font-bold">USD</span>
                                    </div>
                                </div>

                                {/* Exchange Rate */}
                                <div className="text-sm">
                                    <div className={provider.highlighted ? 'text-white/80' : 'text-gray-500'}>
                                        Exchange rate
                                    </div>
                                    <div className={`font-bold ${provider.highlighted ? 'text-white' : 'text-[#1A1A1A]'}`}>
                                        1 EUR = {provider.exchangeRate.toFixed(5)} USD
                                    </div>
                                </div>
                            </div>

                            {/* Fees Breakdown */}
                            <div className={`border-t pt-4 space-y-2 text-sm ${
                                provider.highlighted ? 'border-white/30' : 'border-gray-200'
                            }`}>
                                <div className="flex justify-between">
                                    <span className={provider.highlighted ? 'text-white/80' : 'text-gray-600'}>
                                        Transfer fee
                                    </span>
                                    <span className={`font-bold ${provider.highlighted ? 'text-white' : 'text-[#1A1A1A]'}`}>
                                        {provider.fees.toFixed(2)} EUR
                                    </span>
                                </div>
                                <div className="flex justify-between font-black">
                                    <span className={provider.highlighted ? 'text-white' : 'text-[#1A1A1A]'}>
                                        Total cost
                                    </span>
                                    <span className={provider.highlighted ? 'text-white' : 'text-[#1A1A1A]'}>
                                        {provider.totalCost.toFixed(2)} EUR
                                    </span>
                                </div>
                            </div>

                            {/* Savings Badge */}
                            {provider.highlighted && provider.savings && (
                                <div className="mt-4 bg-white text-[#AE0059] text-center py-3 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg">
                                    <TrendingDown className="w-5 h-5" />
                                    {provider.savings}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Show More Link */}
                <div className="text-center">
                    <button className="text-[#fda80a] font-semibold hover:underline inline-flex items-center gap-2 group">
                        <span>Compare with more providers</span>
                        <svg
                            className="w-4 h-4 transition-transform group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    )
}
