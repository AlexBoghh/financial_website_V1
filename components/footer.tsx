import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Logo from '@/components/ui/logo'

export default function Footer() {
    const productLinks = [
        { label: 'Personal Transfers', href: '#' },
        { label: 'Business Payments', href: '#' },
        { label: 'API Integration', href: '#' },
        { label: 'Pricing', href: '#' },
        { label: 'Supported Countries', href: '#' },
    ]

    const companyLinks = [
        { label: 'About Us', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Press', href: '#' },
        { label: 'Partners', href: '#' },
        { label: 'Contact', href: '#' },
    ]

    const resourcesLinks = [
        { label: 'Help Center', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'API Documentation', href: '#' },
        { label: 'Exchange Rates', href: '#' },
        { label: 'Fee Calculator', href: '#' },
    ]

    const legalLinks = [
        { label: 'Terms of Service', href: '#' },
        { label: 'Privacy Policy', href: '#' },
        { label: 'Cookie Policy', href: '#' },
        { label: 'Compliance', href: '#' },
        { label: 'Licenses', href: '#' },
    ]

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Youtube, href: '#', label: 'YouTube' },
    ]

    return (
        <footer className="border-t border-gray-200 bg-white">
            {/* Newsletter Section */}
            <div className="border-b border-gray-200 bg-gradient-to-r from-[#AE0059]/5 to-[#FB9D0C]/10">
                <div className="mx-auto max-w-7xl px-6 py-16">
                    <div className="grid gap-8 lg:grid-cols-2 items-center">
                        <div>
                            <h3 className="text-3xl font-bold mb-3 text-gray-900">Stay Updated</h3>
                            <p className="text-gray-600 text-lg">
                                Get the latest updates on exchange rates, new features, and industry insights delivered to your inbox.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 h-12 rounded-lg border border-gray-300 bg-white px-4 text-sm outline-none focus:border-[#AE0059] focus:ring-2 focus:ring-[#AE0059]/20 transition-all"
                            />
                            <Button className="h-12 px-8 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] hover:from-[#9A004D] hover:to-[#E58C00] text-white">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <div className="mb-4">
                            <div className="flex items-center gap-3 mb-3">
                                <Logo className="w-8 h-8" />
                                <h2 className="text-2xl font-bold text-[#AE0059]">GlobalPay</h2>
                            </div>
                            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                                Your trusted partner for fast, secure, and cost-effective global payment solutions.
                                Serving businesses and individuals worldwide since 2020.
                            </p>
                        </div>

                        <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex items-start gap-2">
                                <MapPin className="size-4 mt-0.5 flex-shrink-0 text-[#AE0059]" />
                                <span>123 Financial District, London EC2A 4NE, United Kingdom</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="size-4 flex-shrink-0 text-[#AE0059]" />
                                <span>+44 20 1234 5678</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="size-4 flex-shrink-0 text-[#AE0059]" />
                                <span>support@usiremit.com</span>
                            </div>
                        </div>

                        {/* Company Registration */}
                        <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500 space-y-1">
                            <p>Company No. 12345678</p>
                            <p>FCA Regulated: #123456</p>
                            <p>FinCEN MSB: 31000123456789</p>
                        </div>

                        {/* Social Links */}
                        <div className="mt-6">
                            <p className="text-xs font-semibold text-gray-900 mb-3">Follow Us</p>
                            <div className="flex gap-3">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="flex size-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-gradient-to-br hover:from-[#AE0059] hover:to-[#FB9D0C] hover:text-white hover:scale-110 transition-all duration-300 shadow-sm hover:shadow-md"
                                    >
                                        <social.icon className="size-4" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="font-semibold mb-4 text-gray-900">Products</h4>
                        <ul className="space-y-3">
                            {productLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-semibold mb-4 text-gray-900">Company</h4>
                        <ul className="space-y-3">
                            {companyLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-semibold mb-4 text-gray-900">Resources</h4>
                        <ul className="space-y-3">
                            {resourcesLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold mb-4 text-gray-900">Legal</h4>
                        <ul className="space-y-3">
                            {legalLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-[#AE0059] transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-200 bg-gray-50">
                <div className="mx-auto max-w-7xl px-6 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <p>© 2025 GlobalPay. All rights reserved.</p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                            <span className="flex items-center gap-1.5">
                                <span className="size-2 rounded-full bg-[#AE0059]"></span>
                                FCA Regulated #123456
                            </span>
                            <span className="hidden md:inline text-gray-300">|</span>
                            <span className="flex items-center gap-1.5">
                                <span className="size-2 rounded-full bg-[#AE0059]"></span>
                                FinCEN MSB Registered
                            </span>
                            <span className="hidden md:inline text-gray-300">|</span>
                            <span className="flex items-center gap-1.5">
                                <span className="size-2 rounded-full bg-[#AE0059]"></span>
                                PCI DSS Level 1 Certified
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
