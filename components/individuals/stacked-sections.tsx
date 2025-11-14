'use client';

import { ReactLenis } from 'lenis/react';
import { Clock, Zap, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

export default function StackedSections() {
  return (
    <ReactLenis root>
      <article>
        {/* Section 1 - Send Money in Minutes */}
        <section className='text-white h-screen w-full grid place-content-center sticky top-0 relative overflow-hidden'>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: "url('/slides individual/slide 1.png')" }}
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
        <section className='text-white h-screen w-full grid place-content-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative'>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: "url('/slides individual/slide 2.png')" }}
          />
          {/* Dark Overlay */}
          <div className='absolute inset-0 bg-black/40' />

          <div className='relative z-10 max-w-5xl mx-auto px-8'>
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-center tracking-tight leading-[1.1] mb-6'>
              Zero Hidden Fees. <br /> Always Transparent.
            </h2>
            <p className='text-xl md:text-2xl text-white/90 font-normal text-center leading-relaxed max-w-3xl mx-auto'>
              What you see is what you pay. No surprises, no fine print. Just honest, upfront pricing.
            </p>
          </div>
        </section>

        {/* Section 3 - Real Exchange Rates */}
        <section className='text-white h-screen w-full grid place-content-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative'>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: "url('/slides individual/slide 3.png')" }}
          />
          {/* Dark Overlay */}
          <div className='absolute inset-0 bg-black/40' />

          <div className='relative z-10 max-w-5xl mx-auto px-8'>
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-right tracking-tight leading-[1.1] mb-6'>
              Real Rates. <br /> No Markup.
            </h2>
            <p className='text-xl md:text-2xl text-white/90 font-normal text-right leading-relaxed max-w-3xl ml-auto'>
              Get the mid-market rate you see on Google. We don't inflate rates to make extra profit.
            </p>
          </div>
        </section>

        {/* Section 4 - Bank-Level Security */}
        <section className='text-white h-screen w-full grid place-content-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative'>
          {/* Background Image */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{ backgroundImage: "url('/slides individual/slide 4.png')" }}
          />
          {/* Gradient Overlay - Less dark, more vibrant */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/30' />

          <div className='relative z-10 max-w-6xl mx-auto px-8'>
            {/* Main Heading */}
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-center tracking-tight leading-[1] mb-8 drop-shadow-2xl'>
              Your Money is <br /> Always Protected
            </h2>

            {/* Description */}
            <p className='text-xl md:text-2xl text-white/95 font-normal text-center leading-relaxed max-w-3xl mx-auto mb-12 drop-shadow-lg'>
              Bank-level security with full regulatory compliance
            </p>

            {/* CTA Button */}
            <div className='flex justify-center'>
              <button className='group px-10 py-5 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white font-bold text-xl rounded-2xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center gap-3 shadow-xl'>
                Get Started Today
                <ArrowRight className='w-6 h-6 group-hover:translate-x-1 transition-transform' strokeWidth={3} />
              </button>
            </div>
          </div>
        </section>

      </article>
    </ReactLenis>
  );
}
