"use client";

import WorldMap from "@/components/ui/world-map";
import { SparklesCore } from "@/components/ui/sparkles";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { Spotlight as SpotlightNew } from "@/components/ui/spotlight-new";
import { Spotlight } from "@/components/ui/spotlight";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { LampContainer } from "@/components/ui/lamp";
import { motion } from "motion/react";
import Image from "next/image";
import CardDemo from "@/components/cards-demo-3";

export default function ShowcasePage() {
  // Global remittance routes
  const transferRoutes = [
    {
      start: { lat: 40.7128, lng: -74.0060 }, // New York
      end: { lat: 19.0760, lng: 72.8777 },    // Mumbai
    },
    {
      start: { lat: 51.5074, lng: -0.1278 },  // London
      end: { lat: 14.5995, lng: 120.9842 },   // Manila
    },
    {
      start: { lat: 49.2827, lng: -123.1207 }, // Vancouver
      end: { lat: -33.8688, lng: 151.2093 },  // Sydney
    },
    {
      start: { lat: 1.3521, lng: 103.8198 },   // Singapore
      end: { lat: 13.7563, lng: 100.5018 },   // Bangkok
    },
    {
      start: { lat: 25.2048, lng: 55.2708 },   // Dubai
      end: { lat: 31.5497, lng: 74.3436 },    // Lahore
    },
    {
      start: { lat: 37.7749, lng: -122.4194 }, // San Francisco
      end: { lat: 35.6762, lng: 139.6503 },   // Tokyo
    },
  ];

  return (
    <div className="min-h-screen bg-black p-8 space-y-8">
      {/* Card 1: World Map */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="rounded-2xl border bg-card p-8 shadow-xl">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">
                Global Payment Network
              </h2>
              <p className="text-muted-foreground">
                Send money across borders instantly to 120+ countries
              </p>
            </div>

            <div className="w-full">
              <WorldMap
                dots={transferRoutes}
                lineColor="#FB3A7C"
              />
            </div>

            <div className="grid gap-6 grid-cols-3 text-center pt-4">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-primary">120+</div>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-primary">$5B+</div>
                <p className="text-sm text-muted-foreground">Transferred</p>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-primary">&lt;1s</div>
                <p className="text-sm text-muted-foreground">Transfer Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Sparkles - USI Remit */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="h-[40rem] w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-gray-800">
          <h1 className="md:text-6xl text-3xl lg:text-7xl font-bold text-center text-white relative z-20">
            USI Remit
          </h1>
          <div className="w-[40rem] h-40 relative">
            {/* Gradients */}
            <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-[#FB3A7C] to-transparent h-[2px] w-3/4 blur-sm" />
            <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-[#FB3A7C] to-transparent h-px w-3/4" />
            <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-[#FD6D9D] to-transparent h-[5px] w-1/4 blur-sm" />
            <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-[#FD6D9D] to-transparent h-px w-1/4" />

            {/* Core component */}
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1}
              particleDensity={1200}
              className="w-full h-full"
              particleColor="#FB3A7C"
            />

            {/* Radial Gradient to prevent sharp edges */}
            <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
          </div>
        </div>
      </div>

      {/* Card 3: Aurora Background */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="rounded-2xl border border-gray-800 overflow-hidden">
          <AuroraBackground className="h-[40rem]">
            <motion.div
              initial={{ opacity: 0.0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="relative flex flex-col gap-4 items-center justify-center px-4"
            >
              <div className="text-3xl md:text-7xl font-bold text-white text-center">
                Send Money Anywhere, Anytime
              </div>
              <div className="font-light text-base md:text-2xl text-neutral-200 py-4 text-center max-w-2xl">
                Experience the future of global payments. Transfer funds to 120+ countries with zero fees and instant delivery.
              </div>
              <button className="bg-white dark:bg-white rounded-full w-fit text-black px-6 py-3 font-semibold hover:bg-gray-100 transition-colors">
                Get Started Now
              </button>
            </motion.div>
          </AuroraBackground>
        </div>
      </div>

      {/* Card 4: Container Scroll Animation */}
      <div className="w-full max-w-7xl mx-auto">
        <ContainerScroll
          titleComponent={
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                Your Complete Remittance <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FB3A7C] to-[#FD6D9D]">
                  Dashboard Experience
                </span>
              </h1>
              <p className="text-neutral-400 text-base md:text-xl max-w-2xl mx-auto">
                Track all your transfers, manage recipients, and monitor exchange rates in real-time
              </p>
            </div>
          }
        >
          <Image
            src="/dashboard-dark.png"
            alt="USI Remit Dashboard"
            height={720}
            width={1400}
            className="mx-auto rounded-2xl object-cover h-full object-left-top"
            draggable={false}
          />
        </ContainerScroll>
      </div>

      {/* Card 5: Spotlight */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="h-[40rem] w-full rounded-2xl border border-gray-800 bg-black/[0.96] antialiased relative overflow-hidden flex flex-col items-center justify-center">
          <SpotlightNew
            gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(330, 95%, 65%, .12) 0, hsla(330, 95%, 55%, .04) 50%, hsla(330, 95%, 45%, 0) 80%)"
            gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(330, 95%, 65%, .1) 0, hsla(330, 95%, 55%, .04) 80%, transparent 100%)"
            gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(330, 95%, 65%, .08) 0, hsla(330, 95%, 45%, .04) 80%, transparent 100%)"
          />
          <div className="relative z-10 w-full p-8 md:p-12 flex flex-col items-center text-center space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
              Secure & Instant Transfers
            </h2>
            <p className="text-neutral-300 text-lg md:text-xl max-w-2xl">
              Bank-level encryption meets lightning-fast delivery. Your money reaches loved ones in seconds, not days.
            </p>
            <div className="flex gap-4 mt-8">
              <button className="bg-[#FB3A7C] hover:bg-[#FD6D9D] text-white rounded-full px-8 py-3 font-semibold transition-colors">
                Send Money Now
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full px-8 py-3 font-semibold transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Card 6: Spotlight (Simple) */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="h-[40rem] w-full rounded-2xl border border-gray-800 bg-black antialiased relative overflow-hidden flex items-center justify-center">
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="#FB3A7C"
          />
          <div className="relative z-10 w-full max-w-3xl p-8 md:p-12 flex flex-col items-center text-center space-y-6">
            <h2 className="text-4xl md:text-7xl font-bold text-white">
              Fast. Secure. Reliable.
            </h2>
            <p className="text-neutral-400 text-lg md:text-2xl mt-4">
              Send money across borders with confidence. Zero hidden fees, instant delivery, and 24/7 support.
            </p>
          </div>
        </div>
      </div>

      {/* Card 7: Background Ripple Effect */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="h-[40rem] w-full rounded-2xl border border-gray-800 bg-black relative overflow-hidden flex items-center justify-center">
          <BackgroundRippleEffect rows={12} cols={27} cellSize={56} />
          <div className="relative z-10 w-full max-w-3xl p-8 md:p-12 flex flex-col items-center text-center space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold text-white leading-tight"
            >
              Impact
              <br />
              <span className="text-3xl md:text-5xl">With Every Transfer</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-neutral-300 text-lg md:text-xl max-w-2xl"
            >
              Click anywhere to see the ripple effect of your global payments spreading across borders
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex gap-4 pt-6"
            >
              <button className="bg-[#FB3A7C] hover:bg-[#FD6D9D] text-white rounded-lg px-8 py-3 font-semibold transition-colors">
                Start Sending
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Card 8: Hover Border Gradient Button */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="h-[40rem] w-full rounded-2xl border border-gray-800 bg-black flex items-center justify-center p-8">
          <HoverBorderGradient
            containerClassName="rounded-full"
            className="bg-black text-white font-semibold text-xl md:text-2xl px-10 py-5"
            duration={1.5}
          >
            Send Money Globally
          </HoverBorderGradient>
        </div>
      </div>

      {/* Card 9: Lamp Effect */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="h-[40rem] w-full rounded-2xl border border-gray-800 overflow-hidden">
          <LampContainer className="h-[40rem] min-h-0">
            <motion.h1
              initial={{ opacity: 0.5, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="mt-32 py-4 text-center text-4xl font-bold tracking-tight text-white md:text-6xl"
            >
              Illuminate
              <br />
              Your Financial Future
            </motion.h1>
          </LampContainer>
        </div>
      </div>

      {/* Card 10: Cards Demo 3 - AI Tools Animation */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="h-[40rem] w-full rounded-2xl border border-gray-800 bg-black flex items-center justify-center p-8">
          <CardDemo />
        </div>
      </div>
    </div>
  );
}
