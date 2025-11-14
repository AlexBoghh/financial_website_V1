"use client";

import { useTransform, motion, useScroll, MotionValue } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';

const cards = [
  {
    title: 'Send Money Worldwide',
    description: 'Transfer funds to over 150 countries with real-time exchange rates and transparent fees',
    bgImage: '/Card 1.png',
    contentPosition: 'right',
  },
  {
    title: 'Fast & Secure Transfers',
    description: 'Bank-level security with lightning-fast processing. Your money arrives in minutes, not days',
    bgImage: '/Card 2.png',
    contentPosition: 'center',
  },
  {
    title: 'Track Every Transaction',
    description: 'Real-time tracking and instant notifications. Always know where your money is',
    bgImage: '/Card 3.png',
    contentPosition: 'left',
  },
  {
    title: 'Start Sending Today',
    description: 'Join thousands who trust USI Money for fast, secure, and transparent international transfers',
    bgImage: '/Card 4.png',
    contentPosition: 'center',
    isCTA: true,
  },
];

export default function CTAStackSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <section className="bg-white" ref={container}>
      {cards.map((card, i) => {
        const targetScale = 1 - (cards.length - i) * 0.05;
        return (
          <Card
            key={`card_${i}`}
            i={i}
            title={card.title}
            description={card.description}
            bgImage={card.bgImage}
            contentPosition={card.contentPosition}
            isCTA={card.isCTA}
            progress={scrollYProgress}
            range={[i * 0.25, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </section>
  );
}

interface CardProps {
  i: number;
  title: string;
  description: string;
  bgImage: string;
  contentPosition: string;
  isCTA?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

const Card: React.FC<CardProps> = ({
  i,
  title,
  description,
  bgImage,
  contentPosition,
  isCTA,
  progress,
  range,
  targetScale,
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  const getContentAlignment = () => {
    if (contentPosition === 'left') return 'items-start justify-start';
    if (contentPosition === 'right') return 'items-end justify-end';
    return 'items-center justify-center';
  };

  const getTextAlignment = () => {
    if (contentPosition === 'left') return 'text-left';
    if (contentPosition === 'right') return 'text-right';
    return 'text-center';
  };

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="flex flex-col relative -top-[25%] h-[500px] w-[75%] rounded-3xl overflow-hidden origin-top"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={bgImage}
            alt={title}
            fill
            className="object-cover"
            priority={i === 0}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className={`relative z-10 h-full flex ${getContentAlignment()} p-12`}>
          <div className={`max-w-lg space-y-6 ${getTextAlignment()}`}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              {title}
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              {description}
            </p>

            {isCTA && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
                <button className="group px-10 py-4 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center gap-3">
                  Open Your Account
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button className="px-10 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/40 text-white font-bold text-lg rounded-xl hover:bg-white/30 hover:border-white/60 transition-all">
                  Learn More
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
