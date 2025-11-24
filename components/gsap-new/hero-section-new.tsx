'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import gsap from 'gsap'
import { ArrowRight, ArrowDownUp } from 'lucide-react'
import { prefersReducedMotion } from '@/lib/gsap-utils'
import { Globe } from '@/components/ui/globe'
import { AvatarCircles } from '@/components/ui/avatar-circles'
import { US, GB } from 'country-flag-icons/react/3x2'
import dynamic from 'next/dynamic'

const LiquidEtherBackground = dynamic(() => import('@/components/liquid-ether-background'), {
  ssr: false,
})

const avatarUrls = [
    {
        imageUrl: 'https://avatar.vercel.sh/1',
        profileUrl: '#',
    },
    {
        imageUrl: 'https://avatar.vercel.sh/2',
        profileUrl: '#',
    },
    {
        imageUrl: 'https://avatar.vercel.sh/3',
        profileUrl: '#',
    },
    {
        imageUrl: 'https://avatar.vercel.sh/4',
        profileUrl: '#',
    },
]

export default function HeroSectionNew() {
    const containerRef = useRef<HTMLDivElement>(null)
    const headingRef = useRef<HTMLHeadingElement>(null)
    const [sendAmount, setSendAmount] = useState('1000')
    const [receiveAmount, setReceiveAmount] = useState('1250')

    // Simple exchange rate calculation (1.25 rate as example)
    const handleSendAmountChange = (value: string) => {
        setSendAmount(value)
        const numValue = parseFloat(value) || 0
        setReceiveAmount((numValue * 1.25).toFixed(2))
    }

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Set initial states for cards to prevent flash
            gsap.set('.glass-card', { opacity: 0, scale: 0.95 })

            const tl = gsap.timeline({
                defaults: { ease: 'power2.out' },
            })

            // Background fade-in
            tl.from(containerRef.current, {
                opacity: 0,
                duration: 0.5,
            })

            // Headline word-by-word reveal with bold effect
            if (headingRef.current) {
                const text = headingRef.current.textContent || ''
                const words = text.split(' ')
                headingRef.current.innerHTML = words
                    .map((word) => `<span class="inline-block mr-6">${word}</span>`)
                    .join('')

                tl.from(
                    headingRef.current.children,
                    {
                        opacity: 0,
                        y: 50,
                        rotationX: -90,
                        transformOrigin: '50% 50%',
                        duration: 0.4,
                        stagger: 0.08,
                        ease: 'back.out(1.5)',
                    },
                    '-=0.2'
                )
            }

            // Trust badge fade-in
            tl.from(
                '.hero-trust-badge',
                {
                    opacity: 0,
                    y: 30,
                    duration: 0.6,
                },
                '-=0.8'
            )

            // Subtext fade-up
            tl.from(
                '.hero-subtext',
                {
                    opacity: 0,
                    y: 40,
                    duration: 0.8,
                },
                '-=0.4'
            )

            // CTA buttons with spring effect
            tl.from(
                '.hero-cta',
                {
                    opacity: 0,
                    scale: 0.8,
                    y: 30,
                    duration: 0.7,
                    ease: 'elastic.out(1, 0.6)',
                },
                '-=0.4'
            )

            // Calculator card entrance
            tl.from(
                '.hero-calculator',
                {
                    opacity: 0,
                    x: 100,
                    scale: 0.9,
                    duration: 1,
                    ease: 'power3.out',
                },
                '-=0.8'
            )
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center overflow-hidden bg-white">

            {/* Diagonal Shape Container with Animated Gradient Background */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                {/* Animated Gradient Background - Masked */}
                <div
                    className="absolute inset-0 w-full h-full"
                    style={{
                        clipPath: 'polygon(0 0, 100% 0, 100% 46.67%, 0 100%)',
                    }}>
                    {/* Liquid Ether Background */}
                    <LiquidEtherBackground />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#AE0059]/80 via-[#FB9D0C]/60 to-[#FF6B9D]/70 mix-blend-multiply" />
                    {/* Add subtle overlay pattern */}
                    <div className="absolute inset-0 opacity-30" style={{
                        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.2) 0%, transparent 50%),
                                         radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
                                         radial-gradient(circle at 40% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)`
                    }} />
                </div>
            </div>

            {/* Content - Aligned with header max-w-7xl */}
            <div className="relative w-full max-w-7xl mx-auto px-6 py-24 md:py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        {/* Trust Badge with Avatar Circles */}
                        <div className="hero-trust-badge flex items-center gap-4">
                            <AvatarCircles numPeople={50000} avatarUrls={avatarUrls} />
                            <div className="text-white/95">
                                <p className="text-sm font-semibold">Trusted by 50,000+ customers</p>
                                <p className="text-xs text-white/80">Sending money to 200+ countries</p>
                            </div>
                        </div>

                        {/* Main Headline */}
                        <h1
                            ref={headingRef}
                            className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
                            Send Money Globally For Less
                        </h1>

                        {/* Subtext with better spacing and readability */}
                        <p className="hero-subtext text-xl md:text-2xl text-white/95 leading-relaxed max-w-2xl font-light">
                            Save up to 8x more on international transfers. No hidden fees. Real exchange rates.
                        </p>

                        {/* CTA Buttons with better spacing */}
                        <div className="hero-cta flex flex-col sm:flex-row gap-4 pt-4">
                            <Button
                                size="lg"
                                className="bg-white hover:bg-gray-100 text-[#1A1A1A] px-8 py-7 rounded-xl font-semibold text-base shadow-xl hover:shadow-2xl transition-all">
                                Get Started Now
                                <ArrowRight className="ml-2 size-5" />
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-white/50 bg-black/20 text-white hover:bg-black/30 px-8 py-7 rounded-xl font-semibold text-base backdrop-blur-md transition-all shadow-lg">
                                See How It Works
                            </Button>
                        </div>
                    </div>

                    {/* Right Side - Currency Calculator */}
                    <div className="hero-calculator hidden lg:block">
                        <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl">
                            {/* Card Header */}
                            <div className="mb-6">
                                <h3 className="text-white text-xl font-bold mb-1">Calculate Your Savings</h3>
                                <p className="text-white/70 text-sm">See how much you can save</p>
                            </div>

                            {/* Send Amount */}
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-white/90 text-sm font-medium">You Send</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            value={sendAmount}
                                            onChange={(e) => handleSendAmountChange(e.target.value)}
                                            className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-4 text-white text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-white/50 transition-all placeholder:text-white/40"
                                            placeholder="1000"
                                        />
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                                            <US className="w-6 h-4 rounded-sm" />
                                            <span className="text-white font-semibold">USD</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Swap Button */}
                                <div className="flex justify-center">
                                    <button className="bg-white/20 backdrop-blur-sm border border-white/30 p-3 rounded-full hover:bg-white/30 transition-all">
                                        <ArrowDownUp className="size-5 text-white" />
                                    </button>
                                </div>

                                {/* Receive Amount */}
                                <div className="space-y-2">
                                    <label className="text-white/90 text-sm font-medium">Recipient Gets</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={receiveAmount}
                                            readOnly
                                            className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-4 text-white text-2xl font-bold focus:outline-none"
                                        />
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                                            <GB className="w-6 h-4 rounded-sm" />
                                            <span className="text-white font-semibold">GBP</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Exchange Rate Info */}
                            <div className="mt-6 pt-6 border-t border-white/20 bg-black/20 backdrop-blur-sm rounded-xl p-4 -mx-2">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-white/80 text-sm">Exchange Rate</span>
                                    <span className="text-white font-semibold">1 USD = 1.25 GBP</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-white/80 text-sm">Fee</span>
                                    <span className="text-white font-semibold">$0.00</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-white/80 text-sm">Total Savings</span>
                                    <span className="text-green-300 font-bold text-lg">$48.00</span>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <Button className="w-full mt-6 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] hover:from-[#9A004D] hover:to-[#E58D00] text-white py-6 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all">
                                Start Transfer
                                <ArrowRight className="ml-2 size-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
