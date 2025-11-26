'use client'
import Link from 'next/link'
import Logo from '@/components/ui/logo'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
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


export const HeroHeader = () => {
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
                className={cn('fixed z-[999] w-full border-b transition-all duration-300', scrolled && 'bg-background/70 backdrop-blur-xl border-border/40 shadow-lg')}>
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
                                                className="text-muted-foreground hover:text-foreground flex items-center gap-1 duration-150">
                                                <span>{item.name}</span>
                                                {item.submenu && <ChevronDown className="size-3" />}
                                            </Link>

                                            {/* Dropdown Menu */}
                                            {item.submenu && activeDropdown === item.name && (
                                                <div className="absolute left-0 top-full pt-2 z-50">
                                                    <div className="bg-background border rounded-lg shadow-lg p-4 whitespace-nowrap">
                                                        {item.name === 'Products' ? (
                                                            <div className="grid grid-cols-2 gap-8 min-w-[400px]">
                                                                {item.submenu.map((section: any, idx: number) => (
                                                                    <div key={idx}>
                                                                        <div className="text-xs font-semibold text-foreground mb-3 pb-2 border-b">
                                                                            {section.category}
                                                                        </div>
                                                                        <ul className="space-y-2">
                                                                            {section.items.map((subitem: any, subIdx: number) => (
                                                                                <li key={subIdx}>
                                                                                    <Link
                                                                                        href={subitem.href}
                                                                                        className="text-sm text-muted-foreground hover:text-foreground block py-1.5">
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
                                                                            className="block py-2 px-3 rounded hover:bg-muted">
                                                                            <div className="text-sm font-medium text-foreground">
                                                                                {subitem.name}
                                                                            </div>
                                                                            {subitem.description && (
                                                                                <div className="text-xs text-muted-foreground mt-0.5 whitespace-normal max-w-[260px]">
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

                        <div className="bg-background in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-4 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
                            <div className="lg:hidden">
                                <ul className="space-y-6 text-base">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                href={item.href}
                                                className="text-muted-foreground hover:text-foreground block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit md:items-center">
                                <div className="hidden lg:flex items-center gap-3 text-sm text-muted-foreground border-r pr-4">
                                    <span>EN</span>
                                    <span>|</span>
                                    <span>PK</span>
                                </div>
                                <ThemeToggle />
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm">
                                    <Link href="/coming-soon">
                                        <span>Login</span>
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    style={{ backgroundColor: '#FB3A7C' }}>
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
