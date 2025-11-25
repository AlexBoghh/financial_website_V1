'use client';
import { useTransform, motion, useScroll, MotionValue } from 'motion/react';
import { useRef, forwardRef } from 'react';
import { Marquee } from '@/components/ui/marquee';
import { AnimatedList } from '@/components/ui/animated-list';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { Globe } from '@/components/ui/globe';
import { cn } from '@/lib/utils';
import Logo from '@/components/ui/logo';
import { US, GB, DE, CA, AU } from 'country-flag-icons/react/3x2';

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'z-10 flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]',
        className
      )}
    >
      {children}
    </div>
  );
});

interface Notification {
  name: string;
  description: string;
  time: string;
  icon: string;
  color: string;
}

const notifications: Notification[] = [
  {
    name: 'Payment Completed',
    description: '$12,500 sent to Acme Corp',
    time: '2m ago',
    icon: '✓',
    color: '#10b981',
  },
  {
    name: 'Transfer Initiated',
    description: '$8,200 to Global Suppliers Ltd',
    time: '5m ago',
    icon: '→',
    color: '#f59e0b',
  },
  {
    name: 'Payment Received',
    description: '$15,000 from Tech Solutions Inc',
    time: '10m ago',
    icon: '↓',
    color: '#10b981',
  },
  {
    name: 'Fee Saved',
    description: 'You saved $48 on this transfer',
    time: '12m ago',
    icon: '%',
    color: '#8b5cf6',
  },
  {
    name: 'Rate Locked',
    description: '1 USD = 0.82 EUR for 24h',
    time: '15m ago',
    icon: '◎',
    color: '#3b82f6',
  },
  {
    name: 'Recipient Added',
    description: 'John Doe added to recipients',
    time: '20m ago',
    icon: '+',
    color: '#6366f1',
  },
];

const NotificationItem = ({ name, description, icon, color, time }: Notification) => {
  return (
    <figure
      className={cn(
        'relative mx-auto min-h-fit w-full max-w-[380px] cursor-pointer overflow-hidden rounded-xl p-3',
        'transition-all duration-200 ease-in-out hover:scale-[102%]',
        'bg-white border border-gray-100 shadow-sm hover:shadow-md'
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <div
          className="flex size-9 items-center justify-center rounded-lg font-bold text-white text-sm"
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>
        <div className="flex flex-col overflow-hidden flex-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-900">{name}</span>
            <span className="text-xs text-gray-400">{time}</span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        </div>
      </div>
    </figure>
  );
};

function AnimatedBeamIntegrations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);
  const div4Ref = useRef<HTMLDivElement>(null);
  const div5Ref = useRef<HTMLDivElement>(null);
  const div6Ref = useRef<HTMLDivElement>(null);
  const div7Ref = useRef<HTMLDivElement>(null);

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-10"
      ref={containerRef}
    >
      <div className="flex size-full max-w-lg flex-row items-stretch justify-between gap-10">
        <div className="flex flex-col justify-center">
          <Circle ref={div7Ref}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000000"
              strokeWidth="2"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Circle>
        </div>
        <div className="flex flex-col justify-center">
          <Circle ref={div6Ref} className="size-16 p-2">
            <Logo />
          </Circle>
        </div>
        <div className="flex flex-col justify-center gap-2">
          <Circle ref={div1Ref}>
            <US className="w-6 h-4" />
          </Circle>
          <Circle ref={div2Ref}>
            <GB className="w-6 h-4" />
          </Circle>
          <Circle ref={div3Ref}>
            <DE className="w-6 h-4" />
          </Circle>
          <Circle ref={div4Ref}>
            <CA className="w-6 h-4" />
          </Circle>
          <Circle ref={div5Ref}>
            <AU className="w-6 h-4" />
          </Circle>
        </div>
      </div>

      {/* AnimatedBeams */}
      <AnimatedBeam containerRef={containerRef} fromRef={div1Ref} toRef={div6Ref} duration={3} />
      <AnimatedBeam containerRef={containerRef} fromRef={div2Ref} toRef={div6Ref} duration={3} />
      <AnimatedBeam containerRef={containerRef} fromRef={div3Ref} toRef={div6Ref} duration={3} />
      <AnimatedBeam containerRef={containerRef} fromRef={div4Ref} toRef={div6Ref} duration={3} />
      <AnimatedBeam containerRef={containerRef} fromRef={div5Ref} toRef={div6Ref} duration={3} />
      <AnimatedBeam containerRef={containerRef} fromRef={div6Ref} toRef={div7Ref} duration={3} />
    </div>
  );
}

const transactions = [
  { name: 'Payroll Transfer', body: 'Monthly payroll processed to 150 employees.' },
  { name: 'Supplier Payment', body: 'Bulk payment to 45 international suppliers.' },
  { name: 'Tax Remittance', body: 'Automated tax payments with compliance reporting.' },
  { name: 'Vendor Invoice', body: 'Real-time invoice processing with multi-currency.' },
];

const features = [
  {
    title: 'Lightning-Fast Transfers',
    description:
      'Send money to over 200 countries in seconds. Our advanced infrastructure ensures your transfers are processed in real-time, so recipients get their funds instantly.',
    color: '#5196fd',
  },
  {
    title: 'Transparent Pricing',
    description:
      'No hidden fees, no surprises. See exactly what you pay upfront with our transparent pricing model. Save up to 8x compared to traditional banks.',
    color: '#8f89ff',
  },
  {
    title: 'Bank-Grade Security',
    description:
      'Your money is protected with military-grade encryption, 2FA, and full regulatory compliance. Sleep easy knowing your transfers are 100% secure.',
    color: '#13006c',
  },
  {
    title: 'Global Network',
    description:
      'Connected to 180+ countries and territories worldwide. Our extensive global network ensures your money reaches any corner of the world with local payment methods and competitive exchange rates.',
    color: '#ed649e',
  },
];

export default function FeaturesStickyScroll() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <div className='bg-white'>
      <main className='relative' ref={container}>
        {/* Header - no longer sticky */}
        <div className='relative bg-white border-b border-gray-200/50'>
          <section className='text-gray-900 w-full py-16 px-6'>
            <div className='max-w-4xl mx-auto text-center space-y-4'>
              <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight'>
                Why Choose GlobalPay
              </h2>
              <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto'>
                Experience the future of international money transfers with our secure, fast, and transparent platform.
              </p>
            </div>
          </section>
        </div>

        <section className='text-white w-full bg-white pt-8 pb-20'>
          {features.map((feature, i) => {
            const targetScale = 1 - (features.length - i) * 0.05;
            return (
              <Card
                key={`p_${i}`}
                i={i}
                title={feature?.title}
                color={feature?.color}
                description={feature?.description}
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </section>
      </main>
    </div>
  );
}

interface CardProps {
  i: number;
  title: string;
  description: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const Card: React.FC<CardProps> = ({
  i,
  title,
  description,
  color,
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

  // Get the animated component for each card
  const getAnimatedContent = () => {
    switch (i) {
      case 0: // Transaction History - Marquee
        return (
          <div className="flex items-center justify-center h-full w-full">
            <Marquee
              pauseOnHover
              className="[mask-image:linear-gradient(to_right,transparent_0%,#000_20%,#000_80%,transparent_100%)] [--duration:20s]"
            >
              {transactions.map((t, idx) => (
                <figure
                  key={idx}
                  className={cn(
                    'relative w-64 cursor-pointer overflow-hidden rounded-2xl border-2 p-6 mx-3 h-40 flex flex-col justify-center',
                    'border-gray-200 bg-white',
                    'hover:bg-gradient-to-r hover:from-[#AE0059]/10 hover:to-[#FB9D0C]/10 hover:border-[#AE0059]/30',
                    'transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none'
                  )}
                >
                  <div className="flex flex-row items-center gap-2">
                    <div className="flex flex-col">
                      <figcaption className="text-base font-semibold text-gray-900">{t.name}</figcaption>
                    </div>
                  </div>
                  <blockquote className="mt-3 text-sm text-gray-600 leading-relaxed">{t.body}</blockquote>
                </figure>
              ))}
            </Marquee>
          </div>
        );
      case 1: // Real-Time Notifications
        return (
          <div className="relative h-full w-full overflow-hidden">
            <AnimatedList className="absolute inset-0 px-4 py-4 border-none transition-all duration-300 ease-out" delay={1500}>
              {notifications.map((notification, idx) => (
                <NotificationItem key={idx} {...notification} />
              ))}
            </AnimatedList>
            {/* Fade overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent pointer-events-none" />
            {/* Fade overlay at top */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-gray-50 via-gray-50/60 to-transparent pointer-events-none" />
          </div>
        );
      case 2: // API Integrations
        return <AnimatedBeamIntegrations />;
      case 3: // Global Coverage
        return (
          <div className="relative flex size-full flex-col items-center justify-start overflow-hidden px-8 pt-8">
            <div className="text-center space-y-2 z-10 relative">
              <div className="text-5xl font-black text-gray-900">180+</div>
              <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">Countries & Territories</div>
            </div>
            <div className="relative flex-1 w-full">
              <Globe className="absolute top-0 left-1/2 -translate-x-1/2" />
            </div>
            <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.05),rgba(255,255,255,0))]" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={container}
      className='h-screen flex items-center justify-center sticky top-0'
    >
      <motion.div
        style={{
          scale,
        }}
        className={`relative h-[85vh] md:h-[500px] lg:h-[550px] w-[92%] md:w-[85%] max-w-6xl rounded-3xl overflow-hidden origin-top
          bg-white border border-gray-200 shadow-[0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]
          hover:shadow-[0_0_0_1px_rgba(0,0,0,.03),0_4px_8px_rgba(0,0,0,.07),0_20px_40px_rgba(0,0,0,.07)]
          transition-shadow duration-300 group`}
      >
        {/* Decorative gradient top bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${color}, ${color}dd)` }} />

        {/* Two Column Layout - Vertical on mobile, Horizontal on desktop */}
        <div className='flex flex-col md:flex-row h-full'>
          {/* Top/Left Side - Content (Text on top for mobile) */}
          <div className='h-auto md:h-full w-full md:w-1/2 p-5 md:p-10 lg:p-12 flex flex-col justify-center space-y-3 md:space-y-6'>
            {/* Small color indicator */}
            <div
              className='w-12 h-1 rounded-full'
              style={{ backgroundColor: color }}
            />

            <div className='space-y-2 md:space-y-4'>
              <h2 className='text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight leading-tight'>
                {title}
              </h2>
              <p className='text-sm md:text-lg text-gray-600 leading-relaxed'>
                {description}
              </p>
            </div>
          </div>

          {/* Bottom/Right Side - Animated Content (Animation below text for mobile) */}
          <div className='flex-1 w-full md:w-1/2 relative border-t md:border-t-0 md:border-l border-gray-200 bg-gradient-to-br from-gray-50 to-white min-h-[250px] md:min-h-0'>
            {getAnimatedContent()}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
