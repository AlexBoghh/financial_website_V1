'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { animate, scroll, spring } from 'motion';
import { Iphone } from '@/components/ui/iphone';
import { Safari } from '@/components/ui/safari';

export default function HorizontalScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ulRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const ul = ulRef.current;

    if (!container || !ul) return;

    const items = ul.querySelectorAll('li');
    if (items.length === 0) return;

    const scrollAnimation = animate(
      ul as any,
      {
        transform: [`translateX(0vw)`, `translateX(-${(items.length - 1) * 100}vw)`],
      },
      { easing: spring() } as any
    );

    scroll(scrollAnimation, {
      target: container,
      offset: ['start start', 'end end'],
    });

    const segmentLength = 1 / items.length;
    items.forEach((item, i) => {
      const header = item.querySelector('h2');
      if (header) {
        scroll(animate([header] as any, { x: [800, -800] } as any), {
          target: container,
          offset: [
            [i * segmentLength, 1],
            [(i + 1) * segmentLength, 0],
          ],
        });
      }
    });

    return () => {
      scrollAnimation.stop();
    };
  }, []);

  return (
    <div ref={containerRef} className='relative h-[500vh] bg-white'>
      <div className='sticky top-0 h-screen overflow-hidden'>
        <ul ref={ulRef} className='flex h-full w-full'>
          {/* Panel 1 - Send Money Globally */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#AE0059] to-[#D84B7F] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            {/* Title - Animated */}
            <h2 className='text-[12vw] md:text-[8vw] lg:text-[6vw] font-bold text-white leading-[0.9] relative bottom-0 md:bottom-32 lg:bottom-48 inline-block'>
              SEND MONEY GLOBALLY
            </h2>
            {/* Subtitle */}
            <p className='absolute bottom-20 md:bottom-24 lg:bottom-28 left-4 right-4 md:left-auto md:right-16 lg:right-24 text-center md:text-right text-white/90 text-base md:text-lg lg:text-xl leading-relaxed max-w-none md:max-w-xs z-10'>
              Fast, secure transfers<br />
              to 180+ countries with<br />
              real exchange rates
            </p>
            {/* Mockup - Hidden on mobile, visible on desktop */}
            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 z-10 mb-8 hidden md:block'>
              <Iphone
                className='w-[220px] lg:w-[260px] 2xl:w-[300px]'
                src='/mockup-pictures/phone1.jpeg'
              />
            </div>
          </li>

          {/* Panel 2 - Corporate FX Solutions */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#FB9D0C] to-[#FFC107] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            {/* Title - Animated */}
            <h2 className='text-[14vw] md:text-[10vw] lg:text-[7vw] font-bold text-white leading-[0.9] relative bottom-0 md:bottom-32 lg:bottom-48 inline-block'>
              CORPORATE FX
            </h2>
            {/* Subtitle */}
            <p className='absolute bottom-20 md:bottom-24 lg:bottom-28 left-4 right-4 md:left-auto md:right-16 lg:right-24 text-center md:text-right text-white/90 text-base md:text-lg lg:text-xl leading-relaxed max-w-none md:max-w-xs z-10'>
              Enterprise-grade foreign<br />
              exchange solutions for<br />
              global businesses
            </p>
            {/* Mockup - Hidden on mobile, visible on desktop */}
            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 z-10 mb-8 hidden md:block'>
              <Iphone
                className='w-[220px] lg:w-[260px] 2xl:w-[300px]'
                src='/mockup-pictures/phone2.jpeg'
              />
            </div>
          </li>

          {/* Panel 3 - BaaS */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            {/* Title - Animated */}
            <h2 className='text-[22vw] md:text-[14vw] lg:text-[10vw] font-bold text-white leading-[0.9] relative bottom-0 md:bottom-32 lg:bottom-48 inline-block'>
              BaaS
            </h2>
            {/* Subtitle */}
            <p className='absolute bottom-20 md:bottom-24 lg:bottom-28 left-4 right-4 md:left-auto md:right-16 lg:right-24 text-center md:text-right text-white/90 text-base md:text-lg lg:text-xl leading-relaxed max-w-none md:max-w-xs z-10'>
              Banking as a Service<br />
              Embed financial services<br />
              into your platform
            </p>
            {/* Mockup - Hidden on mobile, visible on desktop */}
            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 z-10 mb-8 hidden md:block'>
              <Safari
                className='w-[450px] lg:w-[550px] 2xl:w-[650px]'
                url='app.globalpay.com'
                imageSrc='/mockup-pictures/dashboard.png'
              />
            </div>
          </li>

          {/* Panel 4 - RaaS */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#10b981] to-[#14b8a6] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            {/* Title - Animated */}
            <h2 className='text-[22vw] md:text-[14vw] lg:text-[10vw] font-bold text-white leading-[0.9] relative bottom-0 md:bottom-32 lg:bottom-48 inline-block'>
              RaaS
            </h2>
            {/* Subtitle */}
            <p className='absolute bottom-20 md:bottom-24 lg:bottom-28 left-4 right-4 md:left-auto md:right-16 lg:right-24 text-center md:text-right text-white/90 text-base md:text-lg lg:text-xl leading-relaxed max-w-none md:max-w-xs z-10'>
              Remittance as a Service<br />
              White-label money transfer<br />
              infrastructure
            </p>
            {/* Mockup - Hidden on mobile, visible on desktop */}
            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 z-10 mb-8 hidden md:block'>
              <Iphone
                className='w-[220px] lg:w-[260px] 2xl:w-[300px]'
                src='/mockup-pictures/phone3.jpeg'
              />
            </div>
          </li>

          {/* Panel 5 - Payment Accounts */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#1e293b] to-[#334155] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            {/* Title - Animated */}
            <h2 className='text-[11vw] md:text-[10vw] lg:text-[8vw] font-bold text-white leading-[0.9] relative bottom-0 md:bottom-32 lg:bottom-48 inline-block'>
              PAYMENT ACCOUNTS
            </h2>
            {/* Subtitle */}
            <p className='absolute bottom-20 md:bottom-24 lg:bottom-28 left-4 right-4 md:left-auto md:right-16 lg:right-24 text-center md:text-right text-white/90 text-base md:text-lg lg:text-xl leading-relaxed max-w-none md:max-w-xs z-10'>
              Multi-currency accounts<br />
              for seamless global<br />
              transactions
            </p>
            {/* Mockup - Hidden on mobile, visible on desktop */}
            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 z-10 mb-8 hidden md:block'>
              <Iphone
                className='w-[220px] lg:w-[260px] 2xl:w-[300px]'
                src='/mockup-pictures/phone4.jpeg'
              />
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
