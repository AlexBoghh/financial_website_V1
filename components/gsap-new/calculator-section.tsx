'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'
import { ArrowDownUp, TrendingDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

gsap.registerPlugin(ScrollTrigger)

export default function CalculatorSection() {
    const sectionRef = useRef<HTMLElement>(null)
    const [sendAmount, setSendAmount] = useState(1000)
    const [receiveAmount, setReceiveAmount] = useState(1144.75)
    const receiveRef = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        // Simulate exchange rate calculation
        const rate = 1.14475
        setReceiveAmount(sendAmount * rate)
    }, [sendAmount])

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Set initial states to prevent glitch
            gsap.set('.calculator-heading', { opacity: 0, y: 40 })
            gsap.set('.calculator-card', { opacity: 0, y: 60, scale: 0.95 })
            gsap.set('.calculator-stats', { opacity: 0, y: 30 })

            // Heading animation
            gsap.to('.calculator-heading', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.calculator-heading',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            })

            // Calculator card animation
            gsap.to('.calculator-card', {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.calculator-card',
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            })

            // Stats animation
            gsap.to('.calculator-stats', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.calculator-stats',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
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
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="calculator-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-6">
                        Calculate Your Savings
                    </h2>
                    <p className="calculator-heading text-xl text-gray-600 leading-relaxed">
                        See how much you can save with our real exchange rates and transparent fees.
                    </p>
                </div>

                {/* Calculator Card */}
                <div className="calculator-card max-w-2xl mx-auto">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-8 border border-gray-100 relative overflow-hidden">
                        {/* Decorative gradient accent */}
                        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#AE0059] via-[#D84B7F] to-[#FB9D0C]" />

                        {/* Exchange Rate Info */}
                        <div className="space-y-2 text-center">
                            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                <span className="font-medium">
                                    Real-time rate (updated every 5 minutes)
                                </span>
                            </div>
                            <div className="text-2xl font-bold text-[#AE0059]">
                                1 EUR = {(receiveAmount / sendAmount).toFixed(5)} USD
                            </div>
                        </div>

                        {/* Send Amount */}
                        <div className="space-y-4">
                            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                                You send
                            </label>
                            <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border-2 border-gray-200 focus-within:border-[#AE0059] transition-colors">
                                <input
                                    type="number"
                                    value={sendAmount}
                                    onChange={(e) => setSendAmount(Number(e.target.value))}
                                    className="flex-1 text-4xl font-bold border-0 focus:outline-none focus:ring-0 p-0 text-[#3e434b]"
                                />
                                <div className="flex items-center gap-3 px-5 py-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-600 text-sm font-black">
                                        €
                                    </div>
                                    <span className="font-bold text-white text-lg">EUR</span>
                                </div>
                            </div>
                        </div>

                        {/* Exchange Icon */}
                        <div className="flex justify-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-full flex items-center justify-center shadow-lg">
                                <ArrowDownUp className="w-6 h-6 text-white" strokeWidth={3} />
                            </div>
                        </div>

                        {/* Receive Amount */}
                        <div className="space-y-4">
                            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                                They receive
                            </label>
                            <div className="flex items-center gap-4 bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 p-6 rounded-2xl border-2 border-[#AE0059]/30">
                                <span
                                    ref={receiveRef}
                                    className="flex-1 text-4xl font-bold text-[#3e434b]">
                                    {receiveAmount.toLocaleString('en-US', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}
                                </span>
                                <div className="flex items-center gap-3 px-5 py-3 bg-gradient-to-br from-blue-700 to-blue-800 rounded-xl shadow-lg">
                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-800 text-sm font-black">
                                        $
                                    </div>
                                    <span className="font-bold text-white text-lg">USD</span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 text-center">
                                Should arrive in <strong className="text-[#AE0059]">10 hours</strong>
                            </p>
                        </div>

                        {/* Fee Breakdown */}
                        <div className="border-t border-gray-200 pt-6 space-y-3">
                            <div className="flex justify-between text-base">
                                <span className="text-gray-600 font-medium">Transfer fee</span>
                                <span className="font-bold text-green-600">0.00 EUR</span>
                            </div>
                            <div className="flex justify-between text-base">
                                <span className="text-gray-600 font-medium">Our commission</span>
                                <span className="font-bold text-[#AE0059]">6.21 EUR</span>
                            </div>
                            <div className="flex justify-between text-sm pt-2 border-t border-gray-100">
                                <span className="text-gray-500">Total fees (0.62%)</span>
                                <span className="font-bold text-[#3e434b]">6.21 EUR</span>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <Button className="w-full bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] hover:from-[#9A004D] hover:to-[#E58D00] text-white text-lg py-7 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]">
                            Get Started - Send Money Now
                        </Button>
                    </div>
                </div>

                {/* Stats Below Calculator */}
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
                    <div className="calculator-stats text-center p-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-[#AE0059]/10 rounded-full mb-4">
                            <TrendingDown className="w-6 h-6 text-[#AE0059]" />
                        </div>
                        <div className="text-3xl font-black text-[#3e434b] mb-2">8x</div>
                        <div className="text-gray-600 font-medium">Cheaper than banks</div>
                    </div>
                    <div className="calculator-stats text-center p-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FB9D0C]/10 rounded-full mb-4">
                            <div className="w-6 h-6 bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-full" />
                        </div>
                        <div className="text-3xl font-black text-[#3e434b] mb-2">40+</div>
                        <div className="text-gray-600 font-medium">Currencies supported</div>
                    </div>
                    <div className="calculator-stats text-center p-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-[#AE0059]/10 rounded-full mb-4">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        </div>
                        <div className="text-3xl font-black text-[#3e434b] mb-2">10h</div>
                        <div className="text-gray-600 font-medium">Average arrival time</div>
                    </div>
                </div>
            </div>
        </section>
    )
}
