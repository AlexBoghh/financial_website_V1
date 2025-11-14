'use client'

import { ShimmerButton } from '@/components/ui/shimmer-button'
import { Ripple } from '@/components/ui/ripple'
import { MorphingText } from '@/components/ui/morphing-text'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
    const morphingWords = ['Transform', 'Simplify', 'Accelerate', 'Scale']

    return (
        <section className="relative py-32 md:py-40 overflow-hidden bg-white">
            {/* Ripple Background */}
            <Ripple mainCircleSize={200} mainCircleOpacity={0.2} numCircles={8} />

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm px-4 py-2 text-sm">
                        <Sparkles className="size-4 text-[#AE0059]" />
                        <span className="text-gray-700">Get Started Today</span>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
                            Ready to
                        </h2>
                        <MorphingText texts={morphingWords} className="text-[#AE0059]" />
                        <h2 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
                            Your Global Payments?
                        </h2>
                    </div>

                    <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
                        Join 500+ businesses who trust GlobalPay for fast, secure, and cost-effective international transfers.
                        Start sending money globally in minutes.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <ShimmerButton
                            className="h-14 px-8 text-lg font-semibold"
                            background="rgb(174, 0, 89)"
                            shimmerColor="#ffffff"
                            shimmerSize="0.1em"
                            shimmerDuration="2s"
                        >
                            <span className="flex items-center gap-2">
                                Start Free Trial
                                <ArrowRight className="size-5" />
                            </span>
                        </ShimmerButton>

                        <button className="h-14 px-8 text-lg font-semibold rounded-full border-2 border-[#AE0059] text-[#AE0059] hover:bg-[#AE0059] hover:text-white transition-all duration-300">
                            Book a Demo
                        </button>
                    </div>

                    <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            ✓ No setup fees
                        </div>
                        <div className="flex items-center gap-2">
                            ✓ No hidden charges
                        </div>
                        <div className="flex items-center gap-2">
                            ✓ Cancel anytime
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
