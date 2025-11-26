import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { TextEffect } from '@/components/ui/text-effect'
import { AnimatedGroup } from '@/components/ui/animated-group'
import { HeroHeader } from './header'
import LogoCloud from '@/components/logo-cloud'
import { BackgroundGradientAnimation } from '@/components/ui/background-gradient-animation'

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(12px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring' as const,
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

export default function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="overflow-hidden">
                <BackgroundGradientAnimation
                    gradientBackgroundStart="rgb(26, 77, 46)"
                    gradientBackgroundEnd="rgb(45, 95, 63)"
                    firstColor="45, 95, 63"
                    secondColor="26, 77, 46"
                    thirdColor="60, 120, 80"
                    fourthColor="20, 60, 35"
                    fifthColor="80, 140, 100"
                    pointerColor="100, 160, 120"
                    size="80%"
                    blendingValue="hard-light"
                    interactive={true}
                    containerClassName="!h-auto min-h-screen !w-full !relative"
                >
                    <div className="absolute z-50 inset-0 flex flex-col items-center justify-center pointer-events-none px-4">
                        <div className="max-w-5xl mx-auto text-center pointer-events-auto">
                            <TextEffect
                                preset="fade-in-blur"
                                speedSegment={0.3}
                                as="h1"
                                className="mt-8 max-w-4xl mx-auto text-balance text-5xl font-bold md:text-6xl lg:text-7xl text-white drop-shadow-lg lg:mt-16">
                                Pay Anyone, Anywhere.
                            </TextEffect>
                            <TextEffect
                                per="line"
                                preset="fade-in-blur"
                                speedSegment={0.3}
                                delay={0.5}
                                as="p"
                                className="mt-8 max-w-2xl mx-auto text-pretty text-xl text-white/90">
                                Global payouts platform for modern businesses. 200+ countries. 120+ currencies. 0 transaction fees.
                            </TextEffect>

                            <AnimatedGroup
                                variants={{
                                    container: {
                                        visible: {
                                            transition: {
                                                staggerChildren: 0.05,
                                                delayChildren: 0.75,
                                            },
                                        },
                                    },
                                    ...transitionVariants,
                                }}
                                className="mt-12 flex items-center justify-center gap-4">
                                <div
                                    key={1}
                                    className="bg-white/10 rounded-[calc(var(--radius-xl)+0.125rem)] border border-white/20 p-0.5">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="rounded-xl px-6 text-base bg-white text-[#2d5f3f] hover:bg-white/90">
                                        <Link href="/business/contact-sales">
                                            <span className="text-nowrap">Contact Sales</span>
                                        </Link>
                                    </Button>
                                </div>
                                <Button
                                    key={2}
                                    asChild
                                    size="lg"
                                    variant="ghost"
                                    className="h-10.5 rounded-xl px-6 text-base text-white hover:bg-white/10 border border-white/20">
                                    <Link href="/developers/api-reference">
                                        <span className="text-nowrap">View API Docs</span>
                                    </Link>
                                </Button>
                            </AnimatedGroup>
                        </div>

                        <AnimatedGroup
                            variants={{
                                container: {
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.05,
                                            delayChildren: 0.75,
                                        },
                                    },
                                },
                                ...transitionVariants,
                            }}
                            className="pointer-events-auto w-full">
                            <div className="mask-b-from-55% relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-20">
                                <div className="inset-shadow-2xs ring-white/20 bg-white/10 backdrop-blur-sm relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/20 p-4 shadow-lg shadow-black/15 ring-1">
                                    <Image
                                        className="bg-background aspect-15/8 relative hidden rounded-2xl dark:block"
                                        src="/dashboard-dark.png"
                                        alt="GlobalPay Dashboard"
                                        width="2700"
                                        height="1440"
                                    />
                                    <Image
                                        className="z-2 border-border/25 aspect-15/8 relative rounded-2xl border dark:hidden"
                                        src="/dashboard-light.png"
                                        alt="GlobalPay Dashboard"
                                        width="2700"
                                        height="1440"
                                    />
                                </div>
                            </div>
                        </AnimatedGroup>
                    </div>
                </BackgroundGradientAnimation>
                <LogoCloud />
            </main>
        </>
    )
}
