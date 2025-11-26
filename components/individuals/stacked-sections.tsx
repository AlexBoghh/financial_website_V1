'use client';

import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

// Performance optimized: Removed ReactLenis root - conflicts with GSAP ScrollTrigger
// Sticky sections work perfectly with native CSS
export default function StackedSections() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Image paths based on device
  const slides = {
    slide1: isMobile ? '/slides individual/mobile/slide_1_mobile.png' : '/slides individual/slide 1.png',
    slide2: isMobile ? '/slides individual/mobile/slide_2_mobile.png' : '/slides individual/slide 2.png',
    slide3: isMobile ? '/slides individual/mobile/slide_3_mobile.png' : '/slides individual/slide 3.png',
    slide4: isMobile ? '/slides individual/mobile/slide_4_mobile.png' : '/slides individual/slide 4.png',
  };

  return (
    <article className="relative">
      {/* Section 1 - Send Money in Minutes */}
      <section className='text-white h-screen w-full grid place-content-center sticky top-0 relative overflow-hidden will-change-transform'
        style={{ contain: 'layout style paint' }}>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: `url('${slides.slide1}')` }}
          />
          {/* Gradient Overlay */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/30' />

          <div className='relative z-10 max-w-5xl mx-auto px-8'>
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-left tracking-tight leading-[1] mb-8 drop-shadow-2xl'>
              Send Money in Minutes, <br /> Not Days
            </h2>
            <p className='text-xl md:text-2xl text-white/95 font-normal text-left leading-relaxed max-w-4xl drop-shadow-lg'>
              Experience lightning-fast transfers with real-time tracking. Your money arrives when you need it to.
            </p>
          </div>
        </section>

        {/* Section 2 - Zero Hidden Fees */}
        <section className='text-white h-screen w-full grid place-content-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative will-change-transform'
          style={{ contain: 'layout style paint' }}>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: `url('${slides.slide2}')` }}
          />
          {/* Gradient Overlay - Light for vibrant images */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/20' />

          <div className='relative z-10 max-w-5xl mx-auto px-8'>
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-right tracking-tight leading-[1.1] mb-6 drop-shadow-2xl'>
              Zero <br /> Hidden Fees.
            </h2>
            <p className='text-xl md:text-2xl text-white/90 font-normal text-right leading-relaxed max-w-2xl ml-auto'>
              What you see is what you pay. No surprises.
            </p>
          </div>
        </section>

        {/* Section 3 - Real Exchange Rates */}
        <section className='text-white h-screen w-full flex items-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative will-change-transform'
          style={{ contain: 'layout style paint' }}>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: `url('${slides.slide3}')` }}
          />
          {/* Gradient Overlay - Light for vibrant images */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/20' />

          <div className='relative z-10 container mx-auto px-6 md:px-8 lg:px-12'>
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-left tracking-tight leading-[1.1] mb-6 drop-shadow-2xl'>
              Real Rates. <br /> No Markup.
            </h2>
            <p className='text-xl md:text-2xl text-white/90 font-normal text-left leading-relaxed max-w-3xl drop-shadow-lg'>
              Get the mid-market rate you see on Google. <br /> We don&apos;t inflate rates to make extra profit.
            </p>
          </div>
        </section>

        {/* Section 4 - Bank-Level Security */}
        <section className='text-white h-screen w-full flex items-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative will-change-transform'
          style={{ contain: 'layout style paint' }}>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: `url('${slides.slide4}')` }}
          />
          {/* Gradient Overlay - Less dark, more vibrant */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/20' />

          <div className='relative z-10 container mx-auto px-6 md:px-8 lg:px-12'>
            {/* Main Heading */}
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-left tracking-tight leading-[1] mb-8 drop-shadow-2xl'>
              Always <br /> Protected.
            </h2>

            {/* Description */}
            <p className='text-xl md:text-2xl text-white/95 font-normal text-left leading-relaxed max-w-xl mb-12 drop-shadow-lg'>
              Bank-level security. Full compliance.
            </p>

            {/* CTA Button */}
            <div className='flex justify-start'>
              <button className='group px-10 py-5 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white font-bold text-xl rounded-2xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center gap-3 shadow-xl'>
                Get Started Today
                <ArrowRight className='w-6 h-6 group-hover:translate-x-1 transition-transform' strokeWidth={3} />
              </button>
            </div>
          </div>
        </section>

      </article>
  );
}
