"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";

export default function ScrollTextSection() {
  const listRef = useRef<HTMLUListElement>(null);
  const doItRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Configure ScrollTrigger for better performance
    ScrollTrigger.config({
      limitCallbacks: true, // Limit callback frequency
      syncInterval: 150, // Reduce update frequency (default: 16ms)
    });

    const items = gsap.utils.toArray<HTMLLIElement>("ul li", listRef.current);

    if (items.length === 0 || !doItRef.current) return;

    // Set initial opacity - first item visible, rest dimmed
    gsap.set(items, { opacity: (i) => (i !== 0 ? 0.2 : 1) });
    gsap.set(doItRef.current, { opacity: 0.2 });

    // Create animation that brightens items as they come into view and dims previous ones
    const dimmer = gsap
      .timeline()
      .to(items.slice(1), {
        opacity: 1,
        stagger: 0.5,
        ease: "none",
        force3D: true, // Force GPU acceleration
      })
      .to(
        items.slice(0, items.length - 1),
        {
          opacity: 0.2,
          stagger: 0.5,
          ease: "none",
          force3D: true,
        },
        0
      );

    ScrollTrigger.create({
      trigger: items[0],
      endTrigger: items[items.length - 1],
      start: "center center",
      end: "center center",
      animation: dimmer,
      scrub: 0.5, // Increased for smoother performance (was 0.2)
      invalidateOnRefresh: true,
    });

    // Animate "do it" text
    ScrollTrigger.create({
      trigger: doItRef.current,
      start: "center center",
      end: "center center",
      onEnter: () => gsap.to(doItRef.current, { opacity: 1, duration: 0.3, force3D: true }),
      onLeaveBack: () => gsap.to(doItRef.current, { opacity: 0.2, duration: 0.3, force3D: true }),
      scrub: 0.5,
      invalidateOnRefresh: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const scrollItems = [
    "Send to family.",
    "Pay for education.",
    "Support dreams.",
    "Build futures.",
    "Connect hearts.",
    "Transfer instantly.",
    "Save on fees.",
    "Trust completely.",
    "Move globally.",
    "Send securely.",
    "Track easily.",
    "Arrive quickly.",
    "Access anywhere.",
    "Control simply.",
    "Grow together.",
    "Empower lives.",
    "Bridge distances.",
    "Create opportunities.",
    "Make it happen.",
  ];

  return (
    <section className="relative w-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]">
      {/* Header Section */}
      <header className="min-h-screen flex items-center justify-center w-full px-6 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center space-y-6">
            <h1
              className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold leading-[1.1] m-0 mb-6 pb-2"
              style={{
                background: 'linear-gradient(to bottom, white 60%, rgba(255, 255, 255, 0.5))',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent'
              }}
            >
              The Future of<br />Money Transfers
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed">
              Fast, secure, and transparent international money transfers at your fingertips
            </p>
          </div>
        </div>
      </header>

      {/* Main Scroll Section */}
      <main className="relative w-full pb-20">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row">
            {/* Left Side - Sticky Text */}
            <div className="w-full md:w-2/5 flex items-start py-12 md:py-0">
              <h2
                className="sticky top-[50vh] -translate-y-1/2 text-6xl md:text-7xl lg:text-8xl font-black leading-[1.1] m-0 inline-block h-fit"
                style={{
                  background: 'linear-gradient(to bottom, white 50%, rgba(255, 255, 255, 0.25))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  fontWeight: 900
                }}
              >
                you can{" "}
              </h2>
            </div>

            {/* Right Side - Scrolling List */}
            <div className="w-full md:w-3/5">
              <ul ref={listRef} className="list-none m-0 p-0 pt-[50vh] space-y-6 pb-8">
                {scrollItems.map((item, index) => {
                  // Vibrant colors optimized for brand gradient background (pink to orange)
                  // High chroma, high lightness for maximum visibility and vibrancy
                  const colorOptions = [
                    'oklch(95% 0.30 180)',  // Electric cyan - maximum contrast
                    'oklch(96% 0.28 140)',  // Vibrant lime green - fresh pop
                    'oklch(94% 0.32 200)',  // Bright sky blue - cool vivid
                    'oklch(95% 0.29 300)',  // Electric violet - bold complement
                    'oklch(97% 0.25 100)',  // Sunny yellow - warm bright
                    'oklch(93% 0.31 160)',  // Mint green - fresh contrast
                    'oklch(95% 0.30 240)',  // Royal blue - deep vibrant
                    'oklch(96% 0.27 80)',   // Golden yellow - warm accent
                  ];

                  return (
                    <li
                      key={index}
                      className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.25] m-0"
                      style={{
                        color: colorOptions[index % colorOptions.length],
                        opacity: 0.2,
                        fontWeight: 800
                      }}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
              {/* Sticky "do it" text - allows next section to overlay */}
              <div className="h-[50vh] flex items-start pt-8">
                <div
                  ref={doItRef}
                  className="sticky top-[50vh] -translate-y-1/2 text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.25] m-0 font-semibold"
                  style={{
                    background: 'linear-gradient(to bottom, white 50%, rgba(255, 255, 255, 0.25))',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    opacity: 0.2
                  }}
                >
                  do it.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

    </section>
  );
}
