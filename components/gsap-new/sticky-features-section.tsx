'use client';
import { useEffect, useRef } from 'react';
import { InstantTransferVisual } from './sticky-visuals/instant-transfer-visual';
import { TrackingVisual } from './sticky-visuals/tracking-visual';
import { AnalyticsVisual } from './sticky-visuals/analytics-visual';
import { CurrencyVisual } from './sticky-visuals/currency-visual';

interface Section {
  tag: string;
  title: string;
  description: string;
  visual: React.ComponentType;
}

const sections: Section[] = [
  {
    tag: 'Instant Transfers',
    title: 'Send money across borders in seconds',
    description: 'Our advanced infrastructure ensures your international payments arrive instantly, keeping your business moving at the speed of commerce.',
    visual: InstantTransferVisual,
  },
  {
    tag: 'Real-Time Tracking',
    title: 'Track every payment with complete transparency',
    description: 'Monitor your transactions in real-time with detailed insights and notifications at every step of the payment journey.',
    visual: TrackingVisual,
  },
  {
    tag: 'Smart Analytics',
    title: 'Make data-driven decisions with powerful insights',
    description: 'Access comprehensive analytics and reports that help you understand spending patterns and optimize your international payments.',
    visual: AnalyticsVisual,
  },
  {
    tag: 'Multi-Currency',
    title: 'Support for 180+ currencies worldwide',
    description: 'Hold, exchange, and transfer funds in multiple currencies with competitive rates and no hidden fees.',
    visual: CurrencyVisual,
  },
];

export default function StickyFeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sectionElements = sectionsRef.current.filter(Boolean) as HTMLElement[];
    if (sectionElements.length === 0) return;

    // Set the container height
    container.style.setProperty('--stick-items', `${sectionElements.length + 1}00vh`);

    const handleScroll = () => {
      const viewportTop = window.scrollY;
      const containerHeight = container.clientHeight;
      const containerTop = container.offsetTop;
      const containerBottom = containerTop + containerHeight;

      let scrollValue: number;

      if (containerBottom <= viewportTop) {
        scrollValue = sectionElements.length + 1;
      } else if (containerTop >= viewportTop) {
        scrollValue = 0;
      } else {
        scrollValue = ((viewportTop - containerTop) * (sectionElements.length + 1)) / (containerBottom - containerTop);
      }

      const activeIndex = Math.floor(scrollValue) >= sectionElements.length
        ? sectionElements.length - 1
        : Math.floor(scrollValue);

      sectionElements.forEach((section, i) => {
        if (i === activeIndex) {
          section.style.setProperty('--stick-visibility', '1');
          section.style.setProperty('--stick-scale', '1');
        } else {
          section.style.setProperty('--stick-visibility', '0');
          section.style.setProperty('--stick-scale', '0.8');
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="w-full bg-white">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">
        <div
          ref={containerRef}
          className="max-w-md mx-auto lg:max-w-none lg:min-h-[var(--stick-items)]"
        >
          <div className="lg:sticky lg:top-0 lg:h-screen space-y-16 lg:space-y-0">
            {sections.map((section, index) => (
              <section
                key={index}
                ref={(el) => {
                  sectionsRef.current[index] = el;
                }}
                className="lg:absolute lg:inset-0 lg:z-[var(--stick-visibility)]"
              >
                <div className="flex flex-col lg:h-full lg:flex-row space-y-4 space-y-reverse lg:space-y-0 lg:space-x-20">
                  <div className="flex-1 flex items-center lg:opacity-[var(--stick-visibility)] transition-opacity duration-300 order-1 lg:order-none">
                    <div className="space-y-3">
                      <div className="relative inline-flex text-[#AE0059] font-semibold">
                        {section.tag}
                        <svg
                          className="fill-pink-300 absolute top-full w-full"
                          xmlns="http://www.w3.org/2000/svg"
                          width="166"
                          height="4"
                        >
                          <path d="M98.865 1.961c-8.893.024-17.475.085-25.716.182-2.812.019-5.023.083-7.622.116l-6.554.067a2910.9 2910.9 0 0 0-25.989.38c-4.04.067-7.709.167-11.292.27l-1.34.038c-2.587.073-4.924.168-7.762.22-2.838.051-6.054.079-9.363.095-1.994.007-2.91-.08-3.106-.225l-.028-.028c-.325-.253.203-.463 1.559-.62l.618-.059c.206-.02.42-.038.665-.054l1.502-.089 3.257-.17 2.677-.132c.902-.043 1.814-.085 2.744-.126l1.408-.06c4.688-.205 10.095-.353 16.167-.444C37.413 1.22 42.753.98 49.12.824l1.614-.037C54.041.707 57.588.647 61.27.6l1.586-.02c4.25-.051 8.53-.1 12.872-.14C80.266.4 84.912.373 89.667.354l2.866-.01c8.639-.034 17.996 0 27.322.03 6.413.006 13.168.046 20.237.12l2.368.027c1.733.014 3.653.05 5.712.105l2.068.064c5.89.191 9.025.377 11.823.64l.924.09c.802.078 1.541.156 2.21.233 1.892.233.29.343-3.235.364l-3.057.02c-.446.003-.89.008-1.33.014a305.77 305.77 0 0 1-4.33-.004c-2.917-.005-5.864-.018-8.783-.019l-4.982.003a447.91 447.91 0 0 1-3.932-.02l-4.644-.023-4.647-.014c-9.167-.026-18.341-.028-26.923.03l-.469-.043Z" />
                        </svg>
                      </div>
                      <h2 className="text-4xl text-slate-900 font-extrabold">
                        {section.title}
                      </h2>
                      <p className="text-lg text-slate-500">
                        {section.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center lg:scale-[var(--stick-scale)] lg:opacity-[var(--stick-visibility)] transition duration-300">
                    <section.visual />
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
