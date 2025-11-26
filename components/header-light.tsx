'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '@/components/ui/logo'
import { Menu, X, ChevronDown, Wallet, CreditCard, Send, Calculator, Truck, Globe, Users, Code, BookOpen, FileText, DollarSign, Mail, Building2, Smartphone, HelpCircle, Award, TrendingUp, Lightbulb, Package, Newspaper, Star, Image, MessageCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React from 'react'
import { cn } from '@/lib/utils'

const menuItems = [
    {
        name: 'Individuals',
        href: '/individuals',
        megamenu: true,
        submenu: [
            {
                category: 'Personal Products',
                description: 'Money transfer & management',
                items: [
                    { name: 'Remittance', href: '/individuals/remittance', description: 'Send money globally', icon: Send },
                    { name: 'Rate Calculator', href: '/individuals/rate-calculator', description: 'Calculate transfer costs', icon: Calculator },
                    { name: 'Delivery Methods', href: '/individuals/delivery-methods', description: 'Multiple payout options', icon: Truck },
                    { name: 'How It Works', href: '/individuals/how-it-works', description: 'Simple process', icon: Code },
                    { name: 'Network Coverage', href: '/individuals/network-coverage', description: '200+ countries', icon: Globe },
                ]
            },
            {
                category: 'Why Choose Us',
                description: 'Benefits & features',
                items: [
                    { name: 'Why USI Money?', href: '/individuals/why-usi-money', description: 'Pros and cons explained', icon: Award },
                    { name: 'Become an Affiliate', href: '/individuals/affiliate', description: 'Earn commissions', icon: Users },
                ]
            },
            {
                category: 'Get Started',
                description: 'Downloads & support',
                items: [
                    { name: 'Download App', href: '/individuals/download-app', description: 'iOS & Android apps', icon: Smartphone },
                    { name: 'Contact Sales', href: '/individuals/contact-sales', description: 'Get in touch', icon: Mail },
                    { name: 'Help Center', href: '/individuals/help-center', description: 'Support articles', icon: HelpCircle },
                ]
            }
        ]
    },
    {
        name: 'Businesses',
        href: '/business',
        megamenu: true,
        submenu: [
            {
                category: 'Business Solutions',
                description: 'Enterprise payment tools',
                items: [
                    { name: 'Corporate FX', href: '/business/corporate-fx', description: 'Foreign exchange solutions', icon: TrendingUp },
                    { name: 'Remittance', href: '/business/remittance', description: 'Business money transfers', icon: Send },
                    { name: 'Rate Calculator', href: '/business/rate-calculator', description: 'Calculate FX rates', icon: Calculator },
                    { name: 'Process Flow', href: '/business/process-flow', description: 'Payment workflows', icon: Code },
                    { name: 'How It Works', href: '/business/how-it-works', description: 'Simple process', icon: BookOpen },
                    { name: 'Network Coverage', href: '/business/network-coverage', description: 'Global business network', icon: Globe },
                ]
            },
            {
                category: 'Why Choose Us',
                description: 'Business benefits',
                items: [
                    { name: 'Why USI FX?', href: '/business/why-usi-fx', description: 'Business pros and cons', icon: Lightbulb },
                    { name: 'Become an Affiliate', href: '/business/affiliate', description: 'Partner program', icon: Users },
                ]
            },
            {
                category: 'Get Started',
                description: 'Resources & apps',
                items: [
                    { name: 'Download App', href: '/business/download-app', description: 'Business mobile app', icon: Smartphone },
                    { name: 'Contact Sales', href: '/business/contact-sales', description: 'Talk to our team', icon: Mail },
                    { name: 'Help Center', href: '/business/help-center', description: 'Business support', icon: HelpCircle },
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
                    { name: 'Countries', href: '/coverage/countries', description: 'Send to 200+ countries worldwide', icon: Globe },
                    { name: 'Currencies', href: '/coverage/currencies', description: 'Support for 120+ currencies', icon: DollarSign },
                    { name: 'Network Partners', href: '/coverage/network-partners', description: 'Trusted global partners', icon: Users },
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
                category: 'Pay Outs',
                description: 'Pay anyone, anywhere, in the currency they prefer. With Payouts, managing payments becomes seamless and your recipients stay happy',
                categoryHref: '/solutions/payouts',
                isLandingPage: true,
                items: []
            },
            {
                category: 'For Platforms',
                description: 'Platform solutions',
                items: [
                    { name: 'Whitelabels', href: '/solutions/whitelabel', description: 'Launch your branded platform', icon: Building2 },
                    { name: 'BaaS', href: '/solutions/baas', description: 'Banking as a Service integration', icon: Building2 },
                    { name: 'RaaS', href: '/solutions/raas', description: 'Remittance as a Service for partners', icon: Globe },
                    { name: 'Payment Accounts', href: '/solutions/payment-accounts', description: 'Multi-currency accounts', icon: Wallet },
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
                    { name: 'Get Started', href: '/developers/get-started', description: '5-minute setup guide', icon: Code },
                    { name: 'Guides', href: '/developers/guides', description: 'Integration tutorials', icon: BookOpen },
                ]
            },
            {
                category: 'Documentation',
                description: 'Technical resources',
                items: [
                    { name: 'Developer Resources', href: '/developers/resources', description: 'SDKs, libraries & tools', icon: Code },
                    { name: 'API Reference', href: '/developers/api-reference', description: 'Complete API documentation', icon: FileText },
                ]
            },
            {
                category: 'Support',
                description: 'System monitoring',
                items: [
                    { name: 'API Status', href: '/developers/api-status', description: 'Real-time system status', icon: Globe },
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
                description: 'Knowledge & insights',
                items: [
                    { name: 'Guides', href: '/resources/guides', description: 'How-to guides', icon: BookOpen },
                    { name: 'Testimonials', href: '/resources/testimonials', description: 'Customer success stories', icon: Star },
                    { name: 'Blog', href: '/resources/blog', description: 'Latest news & insights', icon: Newspaper },
                ]
            },
            {
                category: 'Media',
                description: 'Press & visuals',
                items: [
                    { name: 'Press Release', href: '/resources/press-release', description: 'Latest announcements', icon: FileText },
                    { name: 'Gallery', href: '/resources/gallery', description: 'Photo & video gallery', icon: Image },
                ]
            },
            {
                category: 'Partner With Us',
                description: 'Collaboration opportunities',
                items: [
                    { name: 'Become a Partner', href: '/resources/become-partner', description: 'Partnership programs', icon: Users },
                    { name: 'FAQs', href: '/resources/faqs', description: 'Frequently asked questions', icon: HelpCircle },
                ]
            }
        ]
    },
    {
        name: 'Pricing',
        href: '#',
        megamenu: true,
        submenu: [
            {
                category: 'Personal',
                description: 'Individual pricing',
                items: [
                    { name: 'Individuals', href: '/pricing/individuals', description: 'Personal account pricing', icon: Users },
                ]
            },
            {
                category: 'Business',
                description: 'Enterprise pricing',
                items: [
                    { name: 'Businesses', href: '/pricing/businesses', description: 'Business account pricing', icon: Building2 },
                    { name: 'Whitelabels', href: '/pricing/whitelabels', description: 'Partner pricing', icon: Package },
                    { name: 'Payment Accounts', href: '/pricing/payment-accounts', description: 'Account pricing', icon: Wallet },
                ]
            }
        ]
    },
    {
        name: 'Contact',
        href: '#',
        megamenu: true,
        submenu: [
            {
                category: 'Get in Touch',
                description: 'Contact & support',
                items: [
                    { name: 'Contact Us', href: '/contact/contact-us', description: 'Get in touch with us', icon: MessageCircle },
                    { name: 'About Us', href: '/contact/about-us', description: 'Who we are', icon: Building2 },
                ]
            }
        ]
    },
]


export const HeaderLight = () => {
    const pathname = usePathname()
    const [menuState, setMenuState] = React.useState(false)
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null)
    const [mobileExpandedItem, setMobileExpandedItem] = React.useState<string | null>(null)
    const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)

    // Clear timeout when component unmounts
    React.useEffect(() => {
        return () => {
            if (closeTimeoutRef.current) {
                clearTimeout(closeTimeoutRef.current)
            }
        }
    }, [])

    // Lock body scroll when mobile menu is open
    React.useEffect(() => {
        if (menuState) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [menuState])

    // Simplified hover handlers - more reliable
    const handleMouseEnter = (itemName: string) => {
        // Clear any pending close timeout
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current)
            closeTimeoutRef.current = null
        }
        setActiveDropdown(itemName)
    }

    const handleMouseLeave = () => {
        // Short delay to allow moving to dropdown
        closeTimeoutRef.current = setTimeout(() => {
            setActiveDropdown(null)
        }, 150)
    }

    // Allow navigation to main link, don't prevent default
    const handleClick = (e: React.MouseEvent, itemName: string, hasSubmenu: boolean, href: string) => {
        // Allow navigation - don't prevent default
        // The dropdown opens on hover, so clicking should navigate
    }

    // Check if current page is active based on pathname (memoized for performance)
    const isPageActive = React.useCallback((item: any) => {
        if (!item.submenu) return pathname === item.href

        // Check if any submenu item links match current path
        return item.submenu.some((section: any) =>
            section.items?.some((subitem: any) => pathname === subitem.href)
        )
    }, [pathname])

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                style={{
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)'
                }}
                className="fixed top-0 z-[999] w-full border-b border-gray-200 shadow-sm transition-all duration-300">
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
                                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200 text-gray-700" />
                                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200 text-gray-700" />
                            </button>

                            <div className="hidden lg:block" onMouseLeave={handleMouseLeave}>
                                <ul className="flex gap-4 text-sm items-center">
                                    {menuItems.map((item, index) => {
                                                        const isActive = isPageActive(item)
                                                        const isOpen = activeDropdown === item.name
                                                        return (
                                                            <li
                                                                key={index}
                                                                className="relative"
                                                                onMouseEnter={() => handleMouseEnter(item.name)}>
                                                                <Link
                                                                    href={item.href}
                                                                    onClick={(e) => handleClick(e, item.name, !!item.submenu, item.href)}
                                                                    className={cn(
                                                                        "flex items-center gap-1 py-1 transition-colors duration-150 relative",
                                                                        isActive
                                                                            ? "text-[#AE0059] font-semibold"
                                                                            : "text-gray-700 hover:text-gray-900"
                                                                    )}>
                                                                    <span>{item.name}</span>
                                                                    {item.submenu && (
                                                                        <ChevronDown className={cn(
                                                                            "size-3 transition-transform duration-200",
                                                                            isOpen && "rotate-180"
                                                                        )} />
                                                                    )}
                                                                    {isActive && (
                                                                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-[#AE0059]" />
                                                                    )}
                                                                </Link>

                                                {/* Mega Menu */}
                                                {item.submenu && activeDropdown === item.name && item.megamenu && (
                                                <div
                                                    className="fixed left-0 right-0 top-[72px] z-[1000]"
                                                    onMouseEnter={() => handleMouseEnter(item.name)}
                                                    onMouseLeave={handleMouseLeave}>
                                                    <div className="bg-white border-t border-gray-200 shadow-2xl"
style={{
                                                        minHeight: '200px'
                                                    }}>
                                                        <div className="max-w-7xl mx-auto px-6 py-8">
                                                            <div className={cn(
                                                                "grid gap-8",
                                                                item.name === 'Coverage' ? "grid-cols-2" :
                                                                item.name === 'Solutions' ? "grid-cols-3" : "grid-cols-4"
                                                            )}>
                                                                {/* Left Promotional Column */}
                                                                <div className="bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] p-8 rounded-2xl flex flex-col justify-between">
                                                                    <div>
                                                                        <h3 className="text-2xl font-bold text-white mb-3 leading-tight">
                                                                            {item.name === 'Individuals' && 'Send Money Globally'}
                                                                            {item.name === 'Businesses' && 'Corporate FX Solutions'}
                                                                            {item.name === 'Coverage' && 'Worldwide Reach'}
                                                                            {item.name === 'Solutions' && 'Payment Solutions'}
                                                                            {item.name === 'Developers' && 'Developer First'}
                                                                            {item.name === 'Resources' && 'Learn & Grow'}
                                                                            {item.name === 'Pricing' && 'Transparent Pricing'}
                                                                            {item.name === 'Contact' && 'Get in Touch'}
                                                                        </h3>
                                                                        <p className="text-white/90 text-sm leading-relaxed mb-6">
                                                                            {item.name === 'Individuals' && 'Fast, secure, and affordable international transfers to over 200 countries.'}
                                                                            {item.name === 'Businesses' && 'Enterprise-grade foreign exchange and payment solutions for businesses worldwide.'}
                                                                            {item.name === 'Coverage' && 'Operating in 200+ countries with support for 120+ currencies worldwide.'}
                                                                            {item.name === 'Solutions' && 'Powerful payment infrastructure for platforms and businesses. From payouts to whitelabel solutions.'}
                                                                            {item.name === 'Developers' && 'Simple APIs, extensive docs, and dedicated support for developers.'}
                                                                            {item.name === 'Resources' && 'Everything you need to succeed with USI Money.'}
                                                                            {item.name === 'Pricing' && 'Clear, competitive rates with no hidden fees.'}
                                                                            {item.name === 'Contact' && 'Connect with our team and learn more about USI Money.'}
                                                                        </p>
                                                                    </div>
                                                                    <div className="space-y-3">
                                                                        {item.name === 'Individuals' && (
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
                                                                        {item.name === 'Businesses' && (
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
                                                                                    <span>Dedicated support</span>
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
                                                                                    <span>Global payouts</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Whitelabel platforms</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>API integrations</span>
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
                                                                                    <span>Customer stories</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Partner programs</span>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                        {item.name === 'Pricing' && (
                                                                            <>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>No hidden fees</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Real exchange rates</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Flexible plans</span>
                                                                                </div>
                                                                            </>
                                                                        )}
                                                                        {item.name === 'Contact' && (
                                                                            <>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Email us</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>Live chat</span>
                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-white/90 text-sm">
                                                                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                                                                    <span>About us</span>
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
                                                                                    <>
                                                                                        <div className="text-base font-bold text-gray-900 mb-2">
                                                                                            {section.category}
                                                                                        </div>
                                                                                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                                                                            {section.description}
                                                                                        </p>
                                                                                        <Link
                                                                                            href={section.categoryHref}
                                                                                            className="inline-flex items-center gap-1 text-sm font-semibold text-[#AE0059] hover:text-[#D84B7F] transition-colors group"
                                                                                        >
                                                                                            Get in Touch
                                                                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                                                        </Link>
                                                                                    </>
                                                                                ) : (
                                                                                    <>
                                                                                        <div className="text-base font-bold text-gray-900 mb-1">
                                                                                            {section.category}
                                                                                        </div>
                                                                                        <div className="text-xs text-gray-500">
                                                                                            {section.description}
                                                                                        </div>
                                                                                    </>
                                                                                )}
                                                                            </div>
                                                                        <ul className="space-y-2">
                                                                            {section.items.map((subitem: any, subIdx: number) => {
                                                                                const Icon = subitem.icon
                                                                                const isSubmenuItemActive = pathname === subitem.href
                                                                                return (
                                                                                    <li key={subIdx}>
                                                                                        <Link
                                                                                            href={subitem.href}
                                                                                            className={cn(
                                                                                                "flex items-start gap-3 p-3 rounded-xl transition-colors group",
                                                                                                isSubmenuItemActive
                                                                                                    ? "bg-gradient-to-r from-[#AE0059]/10 to-[#FB9D0C]/10 border-2 border-[#AE0059]/30"
                                                                                                    : "hover:bg-gray-50 border-2 border-transparent"
                                                                                            )}>
                                                                                            {Icon && (
                                                                                                <div className="mt-1">
                                                                                                    <Icon className={cn(
                                                                                                        "w-5 h-5",
                                                                                                        isSubmenuItemActive
                                                                                                            ? "text-[#AE0059]"
                                                                                                            : "text-gray-400 group-hover:text-gray-600"
                                                                                                    )} />
                                                                                                </div>
                                                                                            )}
                                                                                            <div className="flex-1">
                                                                                                <div className={cn(
                                                                                                    "text-sm font-semibold mb-0.5",
                                                                                                    isSubmenuItemActive
                                                                                                        ? "text-[#AE0059]"
                                                                                                        : "text-gray-900"
                                                                                                )}>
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
                            <div className="lg:hidden max-h-[70vh] overflow-y-auto scrollbar-hide">
                                <ul className="space-y-2 text-base">
                                    {menuItems.map((item, index) => {
                                        const hasSubmenu = item.submenu && item.submenu.length > 0
                                        const isExpanded = mobileExpandedItem === item.name
                                        return (
                                            <li key={index} className="border-b border-gray-100 last:border-0">
                                                {hasSubmenu ? (
                                                    <>
                                                        <button
                                                            onClick={() => setMobileExpandedItem(isExpanded ? null : item.name)}
                                                            className="flex items-center justify-between w-full py-3 text-gray-700 hover:text-gray-900"
                                                        >
                                                            <span className="font-medium">{item.name}</span>
                                                            <ChevronDown className={cn(
                                                                "size-4 transition-transform duration-200",
                                                                isExpanded && "rotate-180"
                                                            )} />
                                                        </button>
                                                        {isExpanded && (
                                                            <div className="pb-3 pl-4 space-y-4">
                                                                {/* Main category link */}
                                                                {item.href && item.href !== '#' && (
                                                                    <Link
                                                                        href={item.href}
                                                                        onClick={() => setMenuState(false)}
                                                                        className="flex items-center gap-2 py-2 px-3 text-sm font-semibold text-white bg-gradient-to-r from-[#AE0059] to-[#D84B7F] rounded-lg"
                                                                    >
                                                                        <span>View All {item.name}</span>
                                                                        <ArrowRight className="size-4" />
                                                                    </Link>
                                                                )}
                                                                {item.submenu.map((section: any, sectionIdx: number) => (
                                                                    <div key={sectionIdx}>
                                                                        {section.category && (
                                                                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                                                                                {section.category}
                                                                            </p>
                                                                        )}
                                                                        {/* Handle landing page sections */}
                                                                        {section.isLandingPage && section.categoryHref && (
                                                                            <Link
                                                                                href={section.categoryHref}
                                                                                onClick={() => setMenuState(false)}
                                                                                className="flex items-center gap-2 py-1.5 text-sm text-gray-600 hover:text-[#AE0059]"
                                                                            >
                                                                                <ArrowRight className="size-4" />
                                                                                <span>View {section.category}</span>
                                                                            </Link>
                                                                        )}
                                                                        <ul className="space-y-2">
                                                                            {section.items?.map((subitem: any, subIdx: number) => (
                                                                                <li key={subIdx}>
                                                                                    <Link
                                                                                        href={subitem.href}
                                                                                        onClick={() => setMenuState(false)}
                                                                                        className="flex items-center gap-2 py-1.5 text-sm text-gray-600 hover:text-[#AE0059]"
                                                                                    >
                                                                                        {subitem.icon && <subitem.icon className="size-4" />}
                                                                                        <span>{subitem.name}</span>
                                                                                    </Link>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </>
                                                ) : (
                                                    <Link
                                                        href={item.href}
                                                        onClick={() => setMenuState(false)}
                                                        className="block py-3 text-gray-700 hover:text-gray-900 font-medium"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                )}
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit md:items-center">
                                <div className="hidden lg:flex items-center gap-3 text-sm border-r pr-4 text-gray-600 border-gray-300">
                                    <span>EN</span>
                                    <span>|</span>
                                    <span>PK</span>
                                </div>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="border-gray-300 text-gray-700 hover:bg-gray-100">
                                    <Link href="/coming-soon">
                                        <span>Login</span>
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    className="bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] hover:from-[#9A004D] hover:to-[#E58D00] text-white">
                                    <Link href="/coming-soon">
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
