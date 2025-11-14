'use client'

import { FileTextIcon, CalendarIcon } from '@radix-ui/react-icons'
import { BellIcon, Share2Icon } from 'lucide-react'
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid'
import { Marquee } from '@/components/ui/marquee'
import { Calendar } from '@/components/ui/calendar'
import { AnimatedList } from '@/components/ui/animated-list'
import { AnimatedBeam } from '@/components/ui/animated-beam'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { forwardRef, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'

gsap.registerPlugin(ScrollTrigger)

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
    )
})

interface Notification {
    name: string
    description: string
    time: string
    icon: string
    color: string
}

const notifications: Notification[] = [
    {
        name: 'Payment Completed',
        description: '$12,500 sent to Acme Corp',
        time: '2m ago',
        icon: '💸',
        color: '#00C9A7',
    },
    {
        name: 'Transfer Initiated',
        description: '$8,200 to Global Suppliers Ltd',
        time: '5m ago',
        icon: '📤',
        color: '#FFB800',
    },
    {
        name: 'Payment Received',
        description: '$15,000 from Tech Solutions Inc',
        time: '10m ago',
        icon: '💰',
        color: '#00C9A7',
    },
    {
        name: 'Compliance Check Passed',
        description: 'All transactions verified',
        time: '15m ago',
        icon: '✅',
        color: '#00C9A7',
    },
    {
        name: 'Bulk Transfer Complete',
        description: '45 payments processed successfully',
        time: '20m ago',
        icon: '📊',
        color: '#00C9A7',
    },
]

const NotificationItem = ({ name, description, icon, color, time }: Notification) => {
    return (
        <figure
            className={cn(
                'relative mx-auto min-h-fit w-full max-w-[400px] cursor-pointer overflow-hidden rounded-2xl p-4',
                'transition-all duration-200 ease-in-out hover:scale-[103%]',
                'bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]',
                'dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]'
            )}
        >
            <div className="flex flex-row items-center gap-3">
                <div
                    className="flex size-10 items-center justify-center rounded-2xl"
                    style={{
                        backgroundColor: color,
                    }}
                >
                    <span className="text-lg">{icon}</span>
                </div>
                <div className="flex flex-col overflow-hidden">
                    <figcaption className="flex flex-row items-center whitespace-pre text-lg font-medium dark:text-white">
                        <span className="text-sm sm:text-lg">{name}</span>
                        <span className="mx-1">·</span>
                        <span className="text-xs text-gray-500">{time}</span>
                    </figcaption>
                    <p className="text-sm font-normal dark:text-white/60">
                        {description}
                    </p>
                </div>
            </div>
        </figure>
    )
}

function AnimatedBeamIntegrations() {
    const containerRef = useRef<HTMLDivElement>(null)
    const div1Ref = useRef<HTMLDivElement>(null)
    const div2Ref = useRef<HTMLDivElement>(null)
    const div3Ref = useRef<HTMLDivElement>(null)
    const div4Ref = useRef<HTMLDivElement>(null)
    const div5Ref = useRef<HTMLDivElement>(null)
    const div6Ref = useRef<HTMLDivElement>(null)
    const div7Ref = useRef<HTMLDivElement>(null)

    return (
        <div
            className="absolute top-4 right-2 h-[300px] w-full border-none transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)] group-hover:scale-95"
            ref={containerRef}
        >
            <div className="flex size-full flex-col items-stretch justify-between gap-10 max-w-lg mx-auto p-10">
                <div className="flex flex-row items-center justify-between">
                    <Circle ref={div1Ref}>
                        <span className="text-xs font-semibold">QB</span>
                    </Circle>
                    <Circle ref={div5Ref}>
                        <span className="text-xs font-semibold">Xero</span>
                    </Circle>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <Circle ref={div2Ref}>
                        <span className="text-xs font-semibold">SAP</span>
                    </Circle>
                    <Circle ref={div4Ref} className="size-16">
                        <span className="text-2xl font-bold">E</span>
                    </Circle>
                    <Circle ref={div6Ref}>
                        <span className="text-xs font-semibold">NS</span>
                    </Circle>
                </div>
                <div className="flex flex-row items-center justify-between">
                    <Circle ref={div3Ref}>
                        <span className="text-xs font-semibold">Sage</span>
                    </Circle>
                    <Circle ref={div7Ref}>
                        <span className="text-xs font-semibold">ORC</span>
                    </Circle>
                </div>
            </div>

            <AnimatedBeam
                containerRef={containerRef}
                fromRef={div1Ref}
                toRef={div4Ref}
                curvature={-75}
                endYOffset={-10}
            />
            <AnimatedBeam
                containerRef={containerRef}
                fromRef={div2Ref}
                toRef={div4Ref}
            />
            <AnimatedBeam
                containerRef={containerRef}
                fromRef={div3Ref}
                toRef={div4Ref}
                curvature={75}
                endYOffset={10}
            />
            <AnimatedBeam
                containerRef={containerRef}
                fromRef={div5Ref}
                toRef={div4Ref}
                curvature={75}
                endYOffset={-10}
                reverse
            />
            <AnimatedBeam
                containerRef={containerRef}
                fromRef={div6Ref}
                toRef={div4Ref}
                reverse
            />
            <AnimatedBeam
                containerRef={containerRef}
                fromRef={div7Ref}
                toRef={div4Ref}
                curvature={-75}
                endYOffset={10}
                reverse
            />
        </div>
    )
}

const transactions = [
    {
        name: 'Payroll Transfer',
        body: 'Monthly payroll processed to 150 employees across 12 countries with instant settlement.',
    },
    {
        name: 'Supplier Payment',
        body: 'Bulk payment to 45 international suppliers with automated invoice matching and reconciliation.',
    },
    {
        name: 'Tax Remittance',
        body: 'Automated tax payments to multiple jurisdictions with compliance reporting and audit trails.',
    },
    {
        name: 'Vendor Invoice',
        body: 'Real-time processing of vendor invoices with multi-currency support and competitive exchange rates.',
    },
    {
        name: 'Commission Payout',
        body: 'Automated commission distribution to sales teams globally with instant notifications.',
    },
]

const features = [
    {
        Icon: FileTextIcon,
        name: 'Transaction History',
        description: 'Complete audit trail with automatic categorization and export capabilities.',
        href: '#',
        cta: 'Learn more',
        className: 'col-span-3 lg:col-span-1',
        background: (
            <Marquee
                pauseOnHover
                className="absolute top-10 [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] [--duration:20s]"
            >
                {transactions.map((t, idx) => (
                    <figure
                        key={idx}
                        className={cn(
                            'relative w-32 cursor-pointer overflow-hidden rounded-xl border p-4',
                            'border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]',
                            'dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]',
                            'transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none'
                        )}
                    >
                        <div className="flex flex-row items-center gap-2">
                            <div className="flex flex-col">
                                <figcaption className="text-sm font-medium dark:text-white">
                                    {t.name}
                                </figcaption>
                            </div>
                        </div>
                        <blockquote className="mt-2 text-xs">{t.body}</blockquote>
                    </figure>
                ))}
            </Marquee>
        ),
    },
    {
        Icon: BellIcon,
        name: 'Real-Time Notifications',
        description: 'Get instant alerts for all payment activities and status updates.',
        href: '#',
        cta: 'Learn more',
        className: 'col-span-3 lg:col-span-2',
        background: (
            <AnimatedList className="absolute top-4 right-2 h-[300px] w-full border-none transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)] group-hover:scale-95" delay={2000}>
                {notifications.map((notification, idx) => (
                    <NotificationItem key={idx} {...notification} />
                ))}
            </AnimatedList>
        ),
    },
    {
        Icon: Share2Icon,
        name: 'API Integrations',
        description: 'Connect with 100+ accounting and ERP systems seamlessly.',
        href: '#',
        cta: 'Learn more',
        className: 'col-span-3 lg:col-span-2',
        background: <AnimatedBeamIntegrations />,
    },
    {
        Icon: CalendarIcon,
        name: 'Scheduled Payments',
        description: 'Set up recurring transfers and schedule future payments with ease.',
        className: 'col-span-3 lg:col-span-1',
        href: '#',
        cta: 'Learn more',
        background: (
            <Calendar
                mode="single"
                selected={new Date(2025, 10, 31, 0, 0, 0)}
                className="absolute top-10 right-0 origin-top scale-100 rounded-md border transition-all duration-300 ease-out group-hover:scale-105 [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)]"
            />
        ),
    },
]

export default function FeaturesBentoSection() {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Animate section heading
            gsap.from('.features-header', {
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.features-header',
                    start: 'top 85%',
                },
            })

            // Batch animate bento cards with stagger
            ScrollTrigger.batch('.bento-card', {
                onEnter: (elements) => {
                    gsap.from(elements, {
                        opacity: 0,
                        y: 60,
                        scale: 0.95,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'power3.out',
                        clearProps: 'all',
                    })
                },
                start: 'top 80%',
            })
        }, sectionRef)

        return () => {
            ctx.revert()
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <section ref={sectionRef} className="py-20 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
                <div className="features-header text-center space-y-6 mb-16">
                    <h2 className="text-4xl font-bold md:text-5xl">
                        Everything Your Business Needs
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                        Powerful features designed for growing businesses. From API integration to advanced analytics,
                        we provide all the tools you need to manage global payments efficiently.
                    </p>
                </div>

                <BentoGrid>
                    {features.map((feature, idx) => (
                        <div key={idx} className="bento-card">
                            <BentoCard {...feature} />
                        </div>
                    ))}
                </BentoGrid>
            </div>
        </section>
    )
}
