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
        const headerAnimation = animate(
          header as any,
          { x: [800, -800] },
          { easing: spring() } as any
        );

        scroll(headerAnimation, {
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
          {/* Panel 1 - Send Money */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#AE0059] to-[#D84B7F] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            <h2 className='text-[15vw] md:text-[12vw] lg:text-[10vw] font-semibold relative bottom-32 lg:bottom-48 inline-block text-white'>
              SEND MONEY
            </h2>
            <div className='absolute bottom-0 w-full flex justify-center z-10 mb-8'>
              <Iphone
                className='w-[200px] md:w-[250px] lg:w-[280px] 2xl:w-[320px]'
                src='/mockup-pictures/phone1.jpeg'
              />
            </div>
          </li>

          {/* Panel 2 - Track Payments */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#FB9D0C] to-[#FFC107] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            <h2 className='text-[15vw] md:text-[12vw] lg:text-[10vw] font-semibold relative bottom-32 lg:bottom-48 inline-block text-white'>
              TRACK IT
            </h2>
            <div className='absolute bottom-0 w-full flex justify-center z-10 mb-8'>
              <Iphone
                className='w-[200px] md:w-[250px] lg:w-[280px] 2xl:w-[320px]'
                src='/mockup-pictures/phone2.jpeg'
              />
            </div>
          </li>

          {/* Panel 3 - Dashboard */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            <h2 className='text-[15vw] md:text-[12vw] lg:text-[10vw] font-semibold relative bottom-32 lg:bottom-48 inline-block text-white'>
              DASHBOARD
            </h2>
            <div className='absolute bottom-0 w-full flex justify-center z-10 mb-8'>
              <Safari
                className='w-[500px] md:w-[600px] lg:w-[700px] 2xl:w-[800px]'
                url='app.globalpay.com'
                imageSrc='/mockup-pictures/dashboard.png'
              />
            </div>
          </li>

          {/* Panel 4 - Multi-Currency */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#10b981] to-[#14b8a6] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            <h2 className='text-[15vw] md:text-[12vw] lg:text-[10vw] font-semibold relative bottom-32 lg:bottom-48 inline-block text-white'>
              CURRENCIES
            </h2>
            <div className='absolute bottom-0 w-full flex justify-center z-10 mb-8'>
              <Iphone
                className='w-[200px] md:w-[250px] lg:w-[280px] 2xl:w-[320px]'
                src='/mockup-pictures/phone3.jpeg'
              />
            </div>
          </li>

          {/* Panel 5 - Security */}
          <li className='h-full min-w-full flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#1e293b] to-[#334155] relative items-center'>
            <div className='absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]' />
            <h2 className='text-[15vw] md:text-[12vw] lg:text-[10vw] font-semibold relative bottom-32 lg:bottom-48 inline-block text-white'>
              SECURITY
            </h2>
            <div className='absolute bottom-0 w-full flex justify-center z-10 mb-8'>
              <Iphone
                className='w-[200px] md:w-[250px] lg:w-[280px] 2xl:w-[320px]'
                src='/mockup-pictures/phone4.jpeg'
              />
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
