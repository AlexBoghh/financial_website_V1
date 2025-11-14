'use client'

import { useRef } from 'react'
import { AnimatedBeam } from '@/components/ui/animated-beam'

export default function MoneyFlowAnimation() {
    const containerRef = useRef<HTMLDivElement>(null)
    const senderRef = useRef<HTMLDivElement>(null)
    const centerRef = useRef<HTMLDivElement>(null)
    const receiverRef = useRef<HTMLDivElement>(null)

    return (
        <div
            ref={containerRef}
            className="relative w-full max-w-4xl mx-auto h-[180px] flex items-center justify-center">

            {/* Sender */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
                <div
                    ref={senderRef}
                    className="relative flex items-center justify-center w-20 h-20 rounded-xl bg-white border border-gray-200 shadow-sm">
                    <span className="text-3xl">🌍</span>
                </div>
                <div className="text-center">
                    <p className="text-sm font-semibold text-gray-900">Send from</p>
                    <p className="text-xs text-gray-500">190+ Countries</p>
                </div>
            </div>

            {/* Center - GlobalPay */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
                <div
                    ref={centerRef}
                    className="relative flex items-center justify-center w-24 h-24 rounded-xl bg-white border-2 border-[#AE0059] shadow-md">
                    <span className="text-2xl font-black text-[#AE0059]">GP</span>
                </div>
                <div className="text-center">
                    <p className="text-sm font-bold text-[#AE0059]">GlobalPay</p>
                    <p className="text-xs text-gray-500">Instant Transfer</p>
                </div>
            </div>

            {/* Receiver */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
                <div
                    ref={receiverRef}
                    className="relative flex items-center justify-center w-20 h-20 rounded-xl bg-white border border-gray-200 shadow-sm">
                    <span className="text-3xl">💰</span>
                </div>
                <div className="text-center">
                    <p className="text-sm font-semibold text-gray-900">Receive in</p>
                    <p className="text-xs text-gray-500">190+ Countries</p>
                </div>
            </div>

            {/* Animated Beams */}
            <AnimatedBeam
                containerRef={containerRef}
                fromRef={senderRef}
                toRef={centerRef}
                curvature={0}
                gradientStartColor="#AE0059"
                gradientStopColor="#FB9D0C"
                duration={3}
                delay={0}
                pathColor="#E5E7EB"
                pathWidth={2}
                pathOpacity={0.2}
            />
            <AnimatedBeam
                containerRef={containerRef}
                fromRef={centerRef}
                toRef={receiverRef}
                curvature={0}
                gradientStartColor="#AE0059"
                gradientStopColor="#FB9D0C"
                duration={3}
                delay={1}
                pathColor="#E5E7EB"
                pathWidth={2}
                pathOpacity={0.2}
            />
        </div>
    )
}
