"use client";

import { useTransform, motion, useScroll, MotionValue } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';

const cards = [
  {
    title: 'Pay Globally, Save Locally',
    description: 'Send payments to 160+ countries in 50+ currencies with industry-leading exchange rates',
    bgImage: '/Business/slide 1.png',
    contentPosition: 'left',
  },
  {
    title: 'Multi-Currency Accounts',
    description: 'Hold, receive, and manage funds in multiple currencies with local bank details worldwide',
    bgImage: '/Business/slide 2.png',
    contentPosition: 'right',
  },
  {
    title: 'Enterprise-Grade Security',
    description: 'Bank-level encryption, regulatory compliance, and 24/7 fraud monitoring to protect your business',
    bgImage: '/Business/slide 3.png',
    contentPosition: 'left',
  },
  {
    title: 'Ready to Scale Your Business?',
    description: 'Join 50,000+ businesses that trust us for their global payment needs. Get started in minutes.',
    bgImage: '/Business/slide 4.png',
    contentPosition: 'center',
    isCTA: true,
  },
];

export default function BusinessCTAStackSection() {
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
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Content */}
        <div className={`relative z-10 h-full flex ${getContentAlignment()} p-12`}>
          <div className={`max-w-lg space-y-6 ${getTextAlignment()}`}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
              {title}
            </h2>
            <p className="text-xl text-white/90 leading-relaxed drop-shadow-md">
              {description}
            </p>

            {isCTA && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
                <button className="group px-10 py-4 bg-gradient-to-r from-[#1a4d2e] to-[#2d6b45] text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-black/20 hover:scale-105 transition-all flex items-center gap-3">
                  Open Business Account
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button className="px-10 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/40 text-white font-bold text-lg rounded-xl hover:bg-white/30 hover:border-white/60 transition-all">
                  Talk to Sales
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
