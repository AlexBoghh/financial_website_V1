'use client'
import Link from 'next/link'
import Logo from '@/components/ui/logo'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React from 'react'
import { cn } from '@/lib/utils'
import { useScroll } from 'motion/react'

const menuItems = [
    {
        name: 'Products',
        href: '#',
        submenu: [
            {
                category: 'Individuals',
                items: [
                    { name: 'Wallets', href: '#' },
                    { name: 'Cards', href: '#' },
                    { name: 'Remittance', href: '#' },
                    { name: 'Rate Calculator', href: '#' },
                    { name: 'Delivery Methods', href: '#' },
                    { name: 'Network Coverage', href: '#' },
                    { name: 'Become an Affiliate', href: '#' },
                    { name: 'Download App', href: '#' },
                ]
            },
            {
                category: 'Businesses',
                items: [
                    { name: 'Wallets', href: '#' },
                    { name: 'Cards', href: '#' },
                    { name: 'Remittance', href: '#' },
                    { name: 'Rate Calculator', href: '#' },
                    { name: 'Process Flow', href: '#' },
                    { name: 'Network Coverage', href: '#' },
                    { name: 'Payment Accounts', href: '#' },
                    { name: 'Become an Affiliate', href: '#' },
                ]
            }
        ]
    },
    {
        name: 'Coverage',
        href: '#',
        submenu: [
            { name: 'Countries', href: '#', description: '200+ countries covered' },
            { name: 'Currencies', href: '#', description: '120+ currencies supported' },
        ]
    },
    {
        name: 'Solutions',
        href: '#',
        submenu: [
            { name: 'Payouts', href: '#', description: 'Global payment disbursements' },
            { name: 'For Platforms', href: '#', description: 'Embedded payment solutions' },
            { name: 'Whitelabels', href: '#', description: 'Launch your branded platform' },
            { name: 'BaaS', href: '#', description: 'Banking as a Service' },
            { name: 'RaaS', href: '#', description: 'Remittance as a Service' },
            { name: 'Payment Accounts', href: '#', description: 'Multi-currency accounts' },
        ]
    },
    {
        name: 'Developers',
        href: '#',
        submenu: [
            { name: 'Get Started', href: '#' },
            { name: 'Guides', href: '#' },
            { name: 'Developer Resources', href: '#' },
            { name: 'API Reference', href: '#' },
            { name: 'API Status', href: '#' },
        ]
    },
    {
        name: 'Resources',
        href: '#',
        submenu: [
            { name: 'Guides', href: '#' },
            { name: 'Testimonials', href: '#' },
            { name: 'Blog', href: '#' },
            { name: 'Press Release', href: '#' },
            { name: 'Become a Partner', href: '#' },
            { name: 'FAQs', href: '#' },
            { name: 'Photo Gallery', href: '#' },
        ]
    },
    { name: 'Pricing', href: '#' },
    { name: 'Contact', href: '#' },
]


export const HeaderLight = () => {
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

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className={cn('fixed z-[999] w-full border-b border-gray-200 transition-all duration-300', scrolled && 'bg-white/70 backdrop-blur-xl shadow-lg')}>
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
                                    {menuItems.map((item, index) => (
                                        <li
                                            key={index}
                                            className="relative group"
                                            onMouseEnter={() => item.submenu && setActiveDropdown(item.name)}
                                            onMouseLeave={() => setActiveDropdown(null)}>
                                            <Link
                                                href={item.href}
                                                className="text-gray-600 hover:text-gray-900 flex items-center gap-1 duration-150">
                                                <span>{item.name}</span>
                                                {item.submenu && <ChevronDown className="size-3" />}
                                            </Link>

                                            {/* Dropdown Menu */}
                                            {item.submenu && activeDropdown === item.name && (
                                                <div className="absolute left-0 top-full pt-2 z-50">
                                                    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 whitespace-nowrap">
                                                        {item.name === 'Products' ? (
                                                            <div className="grid grid-cols-2 gap-8 min-w-[400px]">
                                                                {item.submenu.map((section: any, idx: number) => (
                                                                    <div key={idx}>
                                                                        <div className="text-xs font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">
                                                                            {section.category}
                                                                        </div>
                                                                        <ul className="space-y-2">
                                                                            {section.items.map((subitem: any, subIdx: number) => (
                                                                                <li key={subIdx}>
                                                                                    <Link
                                                                                        href={subitem.href}
                                                                                        className="text-sm text-gray-600 hover:text-gray-900 block py-1.5">
                                                                                        {subitem.name}
                                                                                    </Link>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <ul className="space-y-1 min-w-[280px]">
                                                                {item.submenu.map((subitem: any, subIdx: number) => (
                                                                    <li key={subIdx}>
                                                                        <Link
                                                                            href={subitem.href}
                                                                            className="block py-2 px-3 rounded hover:bg-gray-100">
                                                                            <div className="text-sm font-medium text-gray-900">
                                                                                {subitem.name}
                                                                            </div>
                                                                            {subitem.description && (
                                                                                <div className="text-xs text-gray-600 mt-0.5 whitespace-normal max-w-[260px]">
                                                                                    {subitem.description}
                                                                                </div>
                                                                            )}
                                                                        </Link>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </li>
                                    ))}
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
                                <div className="hidden lg:flex items-center gap-3 text-sm text-gray-600 border-r border-gray-300 pr-4">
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
