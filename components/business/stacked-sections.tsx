'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Performance optimized: Using native CSS sticky positioning
// Works smoothly with GSAP ScrollTrigger
export default function BusinessStackedSections() {
  return (
    <article className="relative">
      {/* Section 1 - Global Payments */}
      <section className='text-white h-screen w-full flex items-center sticky top-0 relative overflow-hidden will-change-transform'
        style={{ contain: 'layout style paint' }}>
          {/* Background Image - Desktop */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block'
            style={{ backgroundImage: "url('/Business/slide 1.png')" }}
          />
          {/* Background Image - Mobile */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden'
            style={{ backgroundImage: "url('/slides business/mobile/slide_1_mobile_business.png')" }}
          />
          {/* Gradient Overlay */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/30' />

          <div className='relative z-10 container mx-auto px-6 md:px-8 lg:px-12'>
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-left tracking-tight leading-[1] mb-8 drop-shadow-2xl'>
              Pay Suppliers <br /> Worldwide
            </h2>
            <p className='text-xl md:text-2xl text-white/95 font-normal text-left leading-relaxed max-w-3xl drop-shadow-lg'>
              Send payments to 160+ countries in 50+ currencies. Fast, secure, and cost-effective.
            </p>
          </div>
        </section>

        {/* Section 2 - Save on FX */}
        <section className='text-white h-screen w-full flex items-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative will-change-transform'
          style={{ contain: 'layout style paint' }}>
          {/* Background Image - Desktop */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block'
            style={{ backgroundImage: "url('/Business/slide 2.png')" }}
          />
          {/* Background Image - Mobile */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden'
            style={{ backgroundImage: "url('/slides business/mobile/slide_2_mobile_business.png')" }}
          />
          {/* Gradient Overlay - Light for vibrant images */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/20' />

          <div className='relative z-10 container mx-auto px-6 md:px-8 lg:px-12'>
            <div className='ml-auto max-w-3xl'>
              <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-right tracking-tight leading-[1.1] mb-6 drop-shadow-2xl'>
                Save Up to <br /> 19x on Fees
              </h2>
              <p className='text-xl md:text-2xl text-white/90 font-normal text-right leading-relaxed drop-shadow-lg'>
                Real exchange rates. No hidden markups.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 - Multi-Currency Accounts */}
        <section className='text-white h-screen w-full flex items-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative will-change-transform'
          style={{ contain: 'layout style paint' }}>
          {/* Background Image - Desktop */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block'
            style={{ backgroundImage: "url('/Business/slide 3.png')" }}
          />
          {/* Background Image - Mobile */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden'
            style={{ backgroundImage: "url('/slides business/mobile/slide_3_mobile_business.png')" }}
          />
          {/* Gradient Overlay - Light for vibrant images */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/20' />

          <div className='relative z-10 container mx-auto px-6 md:px-8 lg:px-12'>
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-left tracking-tight leading-[1.1] mb-6 drop-shadow-2xl'>
              Hold 50+ <br /> Currencies
            </h2>
            <p className='text-xl md:text-2xl text-white/90 font-normal text-left leading-relaxed max-w-3xl drop-shadow-lg'>
              Multi-currency accounts with local details. <br /> Get paid like a local, anywhere.
            </p>
          </div>
        </section>

        {/* Section 4 - Enterprise Security */}
        <section className='text-white h-screen w-full flex items-center sticky top-0 rounded-tr-3xl rounded-tl-3xl overflow-hidden relative will-change-transform'
          style={{ contain: 'layout style paint' }}>
          {/* Background Image - Desktop */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block'
            style={{ backgroundImage: "url('/Business/slide 4.png')" }}
          />
          {/* Background Image - Mobile */}
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden'
            style={{ backgroundImage: "url('/slides business/mobile/slide_4_mobile_business.png')" }}
          />
          {/* Gradient Overlay - Less dark, more vibrant */}
          <div className='absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/20' />

          <div className='relative z-10 container mx-auto px-6 md:px-8 lg:px-12'>
            {/* Main Heading */}
            <h2 className='text-6xl md:text-7xl lg:text-8xl font-bold text-left tracking-tight leading-[1] mb-8 drop-shadow-2xl'>
              Enterprise <br /> Security
            </h2>

            {/* Description */}
            <p className='text-xl md:text-2xl text-white/95 font-normal text-left leading-relaxed max-w-xl mb-12 drop-shadow-lg'>
              Bank-grade protection. Full compliance.
            </p>

            {/* CTA Button */}
            <div className='flex justify-start'>
              <Link href='/business/contact-sales' className='group px-10 py-5 bg-gradient-to-r from-[#1a4d2e] to-[#2d6b45] text-white font-bold text-xl rounded-2xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center gap-3 shadow-xl'>
                Get Started Today
                <ArrowRight className='w-6 h-6 group-hover:translate-x-1 transition-transform' strokeWidth={3} />
              </Link>
            </div>
          </div>
        </section>

      </article>
  );
}
