'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '@/components/ui/logo'
import { Menu, X, ChevronDown, Wallet, CreditCard, Send, Calculator, Truck, Globe, Users, Code, BookOpen, FileText, DollarSign, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React from 'react'
import { cn } from '@/lib/utils'
import { useScroll } from 'motion/react'

const menuItems = [
    {
        name: 'Products',
        href: '#',
        megamenu: true,
        submenu: [
            {
                category: 'For Individuals',
                categoryHref: '/individuals',
                description: 'Personal finance solutions',
                isLandingPage: true,
                items: [
                    { name: 'Wallets', href: '#', description: 'Multi-currency digital wallets', icon: Wallet },
                    { name: 'Cards', href: '#', description: 'Virtual & physical cards', icon: CreditCard },
                    { name: 'Remittance', href: '#', description: 'Send money globally', icon: Send },
                    { name: 'Rate Calculator', href: '#', description: 'Check exchange rates', icon: Calculator },
                ]
            },
            {
                category: 'For Businesses',
                categoryHref: '/business',
                description: 'Enterprise payment solutions',
                isLandingPage: true,
                items: [
                    { name: 'Business Wallets', href: '#', description: 'Multi-currency accounts', icon: Wallet },
                    { name: 'Corporate Cards', href: '#', description: 'Team expense management', icon: CreditCard },
                    { name: 'Bulk Payments', href: '#', description: 'Mass payouts & transfers', icon: Send },
                    { name: 'Payment Accounts', href: '#', description: 'Dedicated IBAN accounts', icon: DollarSign },
                ]
            },
            {
                category: 'Features',
                description: 'Additional capabilities',
                items: [
                    { name: 'Delivery Methods', href: '#', description: 'Multiple payout options', icon: Truck },
                    { name: 'Network Coverage', href: '#', description: '200+ countries', icon: Globe },
                    { name: 'Become an Affiliate', href: '#', description: 'Partner with us', icon: Users },
                ]
            }
        ]
    },
    {
        name: 'Coverage',
        href: '#',
        megamenu: true,
        submenu: [
            {
                category: 'Global Reach',
                description: 'Our worldwide presence',
                items: [
                    { name: 'Countries', href: '#', description: 'Send to 200+ countries worldwide', icon: Globe },
                    { name: 'Currencies', href: '#', description: 'Support for 120+ currencies', icon: DollarSign },
                    { name: 'Network Partners', href: '#', description: 'Trusted global partners', icon: Users },
                ]
            },
            {
                category: 'Popular Regions',
                description: 'Top destinations',
                items: [
                    { name: 'Europe', href: '#', description: 'EU & European countries', icon: Globe },
                    { name: 'Asia Pacific', href: '#', description: 'APAC region coverage', icon: Globe },
                    { name: 'Americas', href: '#', description: 'North & South America', icon: Globe },
                ]
            }
        ]
    },
    {
        name: 'Solutions',
        href: '#',
        megamenu: true,
        submenu: [
            {
                category: 'For Platforms',
                description: 'Embedded solutions',
                items: [
                    { name: 'Payouts', href: '#', description: 'Global payment disbursements', icon: Send },
                    { name: 'For Platforms', href: '#', description: 'Embedded payment solutions', icon: Code },
                    { name: 'Whitelabels', href: '#', description: 'Launch your branded platform', icon: Users },
                ]
            },
            {
                category: 'API Services',
                description: 'Build with our APIs',
                items: [
                    { name: 'BaaS', href: '#', description: 'Banking as a Service', icon: DollarSign },
                    { name: 'RaaS', href: '#', description: 'Remittance as a Service', icon: Globe },
                    { name: 'Payment Accounts', href: '#', description: 'Multi-currency accounts', icon: Wallet },
                ]
            },
            {
                category: 'Industries',
                description: 'Tailored solutions',
                items: [
                    { name: 'E-commerce', href: '#', description: 'Online retail payments', icon: Send },
                    { name: 'Marketplaces', href: '#', description: 'Multi-vendor platforms', icon: Users },
                    { name: 'Gig Economy', href: '#', description: 'Freelancer payments', icon: DollarSign },
                ]
            }
        ]
    },
    {
        name: 'Developers',
        href: '#',
        megamenu: true,
        submenu: [
            {
                category: 'Get Started',
                description: 'Begin your integration',
                items: [
                    { name: 'Quick Start', href: '#', description: '5-minute setup guide', icon: Code },
                    { name: 'API Keys', href: '#', description: 'Generate API credentials', icon: Code },
                    { name: 'Sample Projects', href: '#', description: 'Ready-to-use examples', icon: FileText },
                ]
            },
            {
                category: 'Documentation',
                description: 'Technical resources',
                items: [
                    { name: 'API Reference', href: '#', description: 'Complete API documentation', icon: BookOpen },
                    { name: 'SDKs & Libraries', href: '#', description: 'Official client libraries', icon: Code },
                    { name: 'Webhooks', href: '#', description: 'Event notifications', icon: Send },
                ]
            },
            {
                category: 'Support',
                description: 'We are here to help',
                items: [
                    { name: 'API Status', href: '#', description: 'Real-time system status', icon: Globe },
                    { name: 'Changelog', href: '#', description: 'Latest API updates', icon: FileText },
                    { name: 'Developer Forum', href: '#', description: 'Community discussions', icon: Users },
                ]
            }
        ]
    },
    {
        name: 'Resources',
        href: '#',
        megamenu: true,
        submenu: [
            {
                category: 'Learn',
                description: 'Knowledge base',
                items: [
                    { name: 'Blog', href: '#', description: 'Latest news & insights', icon: FileText },
                    { name: 'Help Center', href: '#', description: 'Support articles', icon: BookOpen },
                    { name: 'Video Tutorials', href: '#', description: 'Step-by-step guides', icon: FileText },
                ]
            },
            {
                category: 'Company',
                description: 'About us',
                items: [
                    { name: 'About USI Money', href: '#', description: 'Our story & mission', icon: Users },
                    { name: 'Careers', href: '#', description: 'Join our team', icon: Users },
                    { name: 'Press Kit', href: '#', description: 'Media resources', icon: FileText },
                ]
            },
            {
                category: 'Partner With Us',
                description: 'Collaboration opportunities',
                items: [
                    { name: 'Become a Partner', href: '#', description: 'Partnership programs', icon: Users },
                    { name: 'Affiliate Program', href: '#', description: 'Earn commissions', icon: DollarSign },
                    { name: 'Contact Sales', href: '#', description: 'Enterprise solutions', icon: Mail },
                ]
            }
        ]
    },
    { name: 'Pricing', href: '#' },
    { name: 'Contact', href: '#' },
]


export const HeaderLight = () => {
    const pathname = usePathname()
    const [menuState, setMenuState] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null)

    const { scrollYProgress } = useScroll()

    React.useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            setScrolled(latest > 0.05)
        })
        return () => unsubscribe()
    }, [scrollYProgress])

    // Check if current page is active based on pathname
    const isPageActive = (item: any) => {
        if (!item.submenu) return pathname === item.href

        // Check if any submenu category links match current path
        return item.submenu.some((section: any) =>
            section.categoryHref && pathname === section.categoryHref
        )
    }

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className={cn('fixed z-[999] w-full border-b border-white/10 bg-white/40 backdrop-blur-2xl shadow-sm transition-all duration-300', scrolled && 'border-white/20 bg-white/50')}>
                <div className="mx-auto max-w-7xl px-6 transition-all duration-300">
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                        <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
                            <Link
                                href="/"
                                aria-label="home"
                                className="flex items-center space-x-2">
                                <Logo />
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>

                            <div className="hidden lg:block">
                                <ul className="flex gap-6 text-sm items-center">
                                    {menuItems.map((item, index) => {
                                        const isActive = isPageActive(item)
                                        return (
                                            <li
                                                key={index}
                                                className="relative group"
                                                onMouseEnter={() => item.submenu && setActiveDropdown(item.name)}>
                                                <Link
                                                    href={item.href}
                                                    className={cn(
                                                        "flex items-center gap-1 duration-150 relative",
                                                        scrolled
                                                            ? isActive
                                                                ? "text-[#AE0059] font-semibold"
                                                                : "text-gray-600 hover:text-gray-900"
                                                            : isActive
                                                                ? "text-white font-semibold"
                                                                : "text-white hover:text-white/80"
                                                    )}>
                                                    <span>{item.name}</span>
                                                    {item.submenu && <ChevronDown className="size-3" />}
                                                    {isActive && (
                                                        <span className={cn(
                                                            "absolute -bottom-1 left-0 right-0 h-0.5 rounded-full",
                                                            scrolled ? "bg-[#AE0059]" : "bg-white"
                                                        )} />
                                                    )}
                                                </Link>

                                                {/* Mega Menu */}
                                                {item.submenu && activeDropdown === item.name && item.megamenu && (
                                                <div
                                                    className="fixed left-0 right-0 top-0 pt-[72px] z-50 pointer-events-none"
                                                    onMouseLeave={() => setActiveDropdown(null)}>
                                                    <div className="bg-white border-t border-gray-100 shadow-2xl pointer-events-auto">
                                                        <div className="max-w-7xl mx-auto px-6 py-8">
                                                            <div className={cn(
                                                                "grid gap-8",
                                                                item.name === 'Coverage' ? "grid-cols-3" : "grid-cols-4"
                                                            )}>
                                                                {/* Left Promotional Column */}
                                                                <div className="bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] p-8 rounded-2xl flex flex-col justify-between">
                                                                    <div>
                                                                        <h3 className="text-2xl font-bold text-white mb-3 leading-tight">
                                                                            {item.name === 'Products' && 'Send Money Globally'}
                                                                            {item.name === 'Coverage' && 'Worldwide Reach'}
                                                                            {item.name === 'Solutions' && 'Build With Us'}
                                                                            {item.name === 'Developers' && 'Developer First'}
                                                                            {item.name === 'Resources' && 'Learn & Grow'}
                                                                        </h3>
                                                                        <p className="text-white/90 text-sm leading-relaxed mb-6">
                                                                            {item.name === 'Products' && 'Fast, secure, and affordable international transfers to over 200 countries.'}
                                                                            {item.name === 'Coverage' && 'Operating in 200+ countries with support for 120+ currencies worldwide.'}
                                                                            {item.name === 'Solutions' && 'Enterprise-grade APIs and embedded solutions for your platform.'}
                                                                            {item.name === 'Developers' && 'Simple APIs, extensive docs, and dedicated support for developers.'}
                                                                            {item.name === 'Resources' && 'Everything you need to succeed with USI Money.'}
                                                                        </p>
                                                                    </div>
                                                                    <div className="space-y-3">
                                                                        {item.name === 'Products' && (
                                                                            <>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Zero hidden fees</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Real exchange rates</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Instant transfers</span>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                        {item.name === 'Coverage' && (
                                                                            <>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>200+ countries</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>120+ currencies</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Global network</span>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                        {item.name === 'Solutions' && (
                                                                            <>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>RESTful APIs</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>White-label ready</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Enterprise support</span>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                        {item.name === 'Developers' && (
                                                                            <>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>5-minute setup</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Complete docs</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>24/7 dev support</span>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                        {item.name === 'Resources' && (
                                                                            <>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Guides & tutorials</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Community support</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Partner programs</span>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                    </div>
                                                                </div>

                                                                {/* Menu Sections */}
                                                                {item.submenu.map((section: any, idx: number) => {
                                                                    const isSectionActive = section.categoryHref && pathname === section.categoryHref
                                                                    return (
                                                                        <div key={idx} className="space-y-4">
                                                                            <div>
                                                                                {section.isLandingPage ? (
                                                                                    <Link
                                                                                        href={section.categoryHref}
                                                                                        className="inline-block mb-1 group/header"
                                                                                    >
                                                                                        <div className={cn(
                                                                                            "text-base font-bold transition-colors flex items-center gap-2",
                                                                                            isSectionActive
                                                                                                ? "text-[#AE0059]"
                                                                                                : "text-gray-900 group-hover/header:text-[#AE0059]"
                                                                                        )}>
                                                                                            {section.category}
                                                                                            <span className="text-xs opacity-70">→</span>
                                                                                        </div>
                                                                                    </Link>
                                                                                ) : (
                                                                                    <div className="text-base font-bold text-gray-900 mb-1">
                                                                                        {section.category}
                                                                                    </div>
                                                                                )}
                                                                                <div className="text-xs text-gray-500">
                                                                                    {section.description}
                                                                                </div>
                                                                            </div>
                                                                        <ul className="space-y-2">
                                                                            {section.items.map((subitem: any, subIdx: number) => {
                                                                                const Icon = subitem.icon
                                                                                return (
                                                                                    <li key={subIdx}>
                                                                                        <Link
                                                                                            href={subitem.href}
                                                                                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                                                                                            {Icon && (
                                                                                                <div className="mt-1">
                                                                                                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                                                                                                </div>
                                                                                            )}
                                                                                            <div className="flex-1">
                                                                                                <div className="text-sm font-semibold text-gray-900 mb-0.5">
                                                                                                    {subitem.name}
                                                                                                </div>
                                                                                                {subitem.description && (
                                                                                                    <div className="text-xs text-gray-500 leading-relaxed">
                                                                                                        {subitem.description}
                                                                                                    </div>
                                                                                                )}
                                                                                            </div>
                                                                                        </Link>
                                                                                    </li>
                                                                                )
                                                                            })}
                                                                        </ul>
                                                                        </div>
                                                                    )
                                                                })}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                )}
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </div>

                        <div className="bg-white in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-gray-200 p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-4 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                            <div className="lg:hidden">
                                <ul className="space-y-6 text-base">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                href={item.href}
                                                className="text-gray-600 hover:text-gray-900 block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit md:items-center">
                                <div className={cn(
                                    "hidden lg:flex items-center gap-3 text-sm border-r pr-4",
                                    scrolled
                                        ? "text-gray-600 border-gray-300"
                                        : "text-white border-white/30"
                                )}>
                                    <span>EN</span>
                                    <span>|</span>
                                    <span>PK</span>
                                </div>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className={cn(
                                        scrolled
                                            ? "border-gray-300 text-gray-700 hover:bg-gray-100"
                                            : "bg-white border-white text-gray-900 hover:bg-white/90"
                                    )}>
                                    <Link href="#">
                                        <span>Login</span>
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    className="bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] hover:from-[#9A004D] hover:to-[#E58D00] text-white">
                                    <Link href="#">
                                        <span>Register</span>
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
