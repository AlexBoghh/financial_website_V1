"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function BusinessScrollTextSection() {
  const listRef = useRef<HTMLUListElement>(null);
  const doItRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Performance-optimized ScrollTrigger config
    ScrollTrigger.config({
      limitCallbacks: true,
      syncInterval: 40,
    });

    // Use scoped context for better cleanup
    const ctx = gsap.context(() => {
      const items = listRef.current?.querySelectorAll('li');
      if (!items || items.length === 0 || !doItRef.current) return;

      const itemsArray = Array.from(items);

      // Set initial opacity with GPU-accelerated properties
      gsap.set(itemsArray, {
        opacity: (i) => (i !== 0 ? 0.2 : 1),
        willChange: 'opacity'
      });
      gsap.set(doItRef.current, { opacity: 0.2, willChange: 'opacity' });

      // Single optimized timeline for all items
      const dimmer = gsap.timeline({ defaults: { ease: "none", force3D: true } })
        .to(itemsArray.slice(1), {
          opacity: 1,
          stagger: 0.5,
        })
        .to(itemsArray.slice(0, itemsArray.length - 1), {
          opacity: 0.2,
          stagger: 0.5,
        }, 0);

      // Main scroll animation with optimized scrub
      ScrollTrigger.create({
        trigger: itemsArray[0],
        endTrigger: itemsArray[itemsArray.length - 1],
        start: "center center",
        end: "center center",
        animation: dimmer,
        scrub: 1,
        fastScrollEnd: true,
      });

      // Simpler "scale" animation
      gsap.to(doItRef.current, {
        opacity: 1,
        scrollTrigger: {
          trigger: doItRef.current,
          start: "top 60%",
          end: "center center",
          scrub: 1,
        }
      });

    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const scrollItems = [
    "Pay suppliers.",
    "Receive payments.",
    "Convert currencies.",
    "Manage cash flow.",
    "Track expenses.",
    "Automate payroll.",
    "Invoice globally.",
    "Integrate APIs.",
    "Batch payments.",
    "Hedge FX risk.",
    "Open accounts.",
    "Go borderless.",
    "Save on fees.",
    "Scale operations.",
    "Simplify finance.",
    "Grow globally.",
  ];

  return (
    <section ref={sectionRef} className="relative w-full bg-gradient-to-b from-slate-900 to-black">
      {/* Header Section */}
      <header className="relative min-h-screen flex items-center justify-center w-full px-6 py-20"
        style={{ contain: 'layout style' }}>
        {/* Content */}
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="text-center space-y-8">
            <h1
              className="text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] font-extrabold leading-[0.95] m-0 mb-8 tracking-tight"
              style={{
                background: 'linear-gradient(to bottom, white 60%, rgba(255, 255, 255, 0.5))',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent'
              }}
            >
              Business<br />
              <span className="block mt-2">Without Borders.</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed tracking-wide">
              Global payments.<br className="md:hidden" /> Zero friction.<br className="md:hidden" /> Total control.
            </p>
          </div>
        </div>
      </header>

      {/* Main Scroll Section */}
      <main className="relative w-full pb-20">
        <div className="container mx-auto max-w-7xl px-6">

          {/* ===== UNIFIED LAYOUT (Mobile & Desktop) ===== */}
          <div className="flex flex-row">
            {/* Left Side - Sticky "you can" */}
            <div className="w-1/3 md:w-2/5 flex items-start">
              <h2
                className="sticky top-[50vh] -translate-y-1/2 text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-black leading-[1.1] m-0 inline-block h-fit"
                style={{
                  background: 'linear-gradient(to bottom, white 50%, rgba(255, 255, 255, 0.25))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  fontWeight: 900
                }}
              >
                you can
              </h2>
            </div>

            {/* Right Side - Scrolling List */}
            <div className="w-2/3 md:w-3/5">
              <ul ref={listRef} className="list-none m-0 p-0 pt-[45vh] md:pt-[50vh] space-y-4 md:space-y-6 pb-8">
                {scrollItems.map((item, index) => {
                  // Business-themed vibrant colors - greens, teals, and complementary accents
                  const colorOptions = [
                    'oklch(90% 0.25 160)',  // Emerald green
                    'oklch(92% 0.22 180)',  // Teal
                    'oklch(88% 0.28 140)',  // Lime green
                    'oklch(90% 0.24 200)',  // Cyan blue
                    'oklch(91% 0.26 170)',  // Mint
                    'oklch(89% 0.27 150)',  // Spring green
                    'oklch(93% 0.20 190)',  // Light teal
                    'oklch(87% 0.25 130)',  // Yellow-green
                  ];

                  return (
                    <li
                      key={index}
                      className="text-2xl sm:text-3xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.25] m-0"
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
              {/* Sticky "scale" text */}
              <div className="h-[50vh] flex items-start pt-8">
                <div
                  ref={doItRef}
                  className="sticky top-[50vh] -translate-y-1/2 text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-black leading-[1.1] m-0"
                  style={{
                    background: 'linear-gradient(to bottom, white 50%, rgba(255, 255, 255, 0.25))',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    opacity: 0.2
                  }}
                >
                  scale.
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

    </section>
  );
}
