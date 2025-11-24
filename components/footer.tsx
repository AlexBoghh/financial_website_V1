import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube, ArrowRight, Shield, Award, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Logo from '@/components/ui/logo'
import Link from 'next/link'

export default function Footer() {
    const productLinks = [
        { label: 'For Individuals', href: '/individuals' },
        { label: 'For Businesses', href: '/business' },
        { label: 'Payment Accounts', href: '/pricing/payment-accounts' },
        { label: 'Whitelabel Solutions', href: '/pricing/whitelabels' },
        { label: 'API Integration', href: '#' },
    ]

    const companyLinks = [
        { label: 'About Us', href: '/contact/about-us' },
        { label: 'Contact Us', href: '/contact/contact-us' },
        { label: 'Careers', href: '#' },
        { label: 'Press & Media', href: '#' },
        { label: 'Partnerships', href: '#' },
    ]

    const resourcesLinks = [
        { label: 'Help Center', href: '#' },
        { label: 'Blog & Insights', href: '#' },
        { label: 'API Documentation', href: '#' },
        { label: 'Exchange Rates', href: '#' },
        { label: 'Fee Calculator', href: '#' },
    ]

    const legalLinks = [
        { label: 'Terms of Service', href: '#' },
        { label: 'Privacy Policy', href: '#' },
        { label: 'Cookie Policy', href: '#' },
        { label: 'Security & Compliance', href: '#' },
        { label: 'Regulatory Licenses', href: '#' },
    ]

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Youtube, href: '#', label: 'YouTube' },
    ]

    const certifications = [
        { icon: Shield, label: 'FCA Regulated', sublabel: '#123456' },
        { icon: Award, label: 'PCI DSS Level 1', sublabel: 'Certified' },
        { icon: Lock, label: 'FinCEN MSB', sublabel: 'Registered' },
    ]

    return (
        <footer className="bg-gradient-to-b from-gray-900 to-black text-white overflow-x-hidden">
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="mx-auto max-w-7xl px-6 py-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <h3 className="text-3xl md:text-4xl font-bold mb-4">Stay Ahead of the Curve</h3>
                        <p className="text-gray-400 text-lg mb-8">
                            Join 100,000+ subscribers. Get exclusive insights on exchange rates, financial tips, and platform updates.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 h-14 rounded-lg border border-white/20 bg-white/5 backdrop-blur-sm px-6 text-sm text-white placeholder:text-gray-500 outline-none focus:border-[#AE0059] focus:ring-2 focus:ring-[#AE0059]/30 transition-all"
                            />
                            <Button className="h-14 px-8 bg-gradient-to-r from-[#AE0059] to-[#D84B7F] hover:from-[#9A004D] hover:to-[#C43D6F] text-white font-semibold shadow-lg shadow-[#AE0059]/20">
                                Subscribe
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </div>
                        <p className="text-xs text-gray-500 mt-4">
                            By subscribing, you agree to our Privacy Policy and consent to receive updates.
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
                <div className="grid gap-12 lg:gap-8 md:grid-cols-2 lg:grid-cols-6">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <div className="mb-6">
                            <Link href="/" className="flex items-center gap-3 mb-4 group">
                                <Logo className="w-10 h-10" />
                                <h2 className="text-2xl font-black text-white">USI FX</h2>
                            </Link>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                Your trusted partner for fast, secure, and cost-effective international payments.
                                Empowering global commerce since 2015.
                            </p>
                        </div>

                        <div className="space-y-3.5 text-sm">
                            <div className="flex items-start gap-3 group">
                                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#AE0059]/20 transition-colors">
                                    <MapPin className="size-4 text-gray-400 group-hover:text-[#AE0059] transition-colors" />
                                </div>
                                <span className="text-gray-400 mt-1.5">123 Financial District, London EC2A 4NE, United Kingdom</span>
                            </div>
                            <div className="flex items-center gap-3 group">
                                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#AE0059]/20 transition-colors">
                                    <Phone className="size-4 text-gray-400 group-hover:text-[#AE0059] transition-colors" />
                                </div>
                                <a href="tel:+442012345678" className="text-gray-400 hover:text-white transition-colors">+44 20 1234 5678</a>
                            </div>
                            <div className="flex items-center gap-3 group">
                                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#AE0059]/20 transition-colors">
                                    <Mail className="size-4 text-gray-400 group-hover:text-[#AE0059] transition-colors" />
                                </div>
                                <a href="mailto:support@usifx.com" className="text-gray-400 hover:text-white transition-colors">support@usifx.com</a>
                            </div>
                        </div>

                        {/* Social Links & Certifications */}
                        <div className="mt-8">
                            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                                <div>
                                    <p className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Follow Us</p>
                                    <div className="flex gap-2.5">
                                        {socialLinks.map((social) => (
                                            <a
                                                key={social.label}
                                                href={social.href}
                                                aria-label={social.label}
                                                className="flex size-10 items-center justify-center rounded-lg bg-white/5 text-gray-400 hover:bg-gradient-to-br hover:from-[#AE0059] hover:to-[#D84B7F] hover:text-white hover:scale-110 transition-all duration-300"
                                            >
                                                <social.icon className="size-4" />
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                {/* Certifications - Compact */}
                                <div className="hidden sm:flex items-center gap-6 text-xs text-gray-400">
                                    {certifications.map((cert, index) => {
                                        const Icon = cert.icon;
                                        return (
                                            <div key={cert.label} className="flex items-center gap-2">
                                                <Icon className="w-4 h-4 text-[#AE0059]" />
                                                <span className="whitespace-nowrap">{cert.label}</span>
                                                {index < certifications.length - 1 && (
                                                    <span className="ml-4 text-gray-700">|</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                                {/* Certifications - Mobile (stacked) */}
                                <div className="flex sm:hidden flex-wrap gap-3 text-xs text-gray-400">
                                    {certifications.map((cert) => {
                                        const Icon = cert.icon;
                                        return (
                                            <div key={cert.label} className="flex items-center gap-2">
                                                <Icon className="w-4 h-4 text-[#AE0059]" />
                                                <span>{cert.label}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="font-bold mb-5 text-white text-sm uppercase tracking-wider">Products</h4>
                        <ul className="space-y-3">
                            {productLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-bold mb-5 text-white text-sm uppercase tracking-wider">Company</h4>
                        <ul className="space-y-3">
                            {companyLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-bold mb-5 text-white text-sm uppercase tracking-wider">Resources</h4>
                        <ul className="space-y-3">
                            {resourcesLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-bold mb-5 text-white text-sm uppercase tracking-wider">Legal</h4>
                        <ul className="space-y-3">
                            {legalLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 bg-black">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
                        <div className="flex flex-col sm:flex-row items-center gap-4 text-gray-400">
                            <p>© 2025 USI FX. All rights reserved.</p>
                            <span className="hidden sm:inline text-gray-700">|</span>
                            <p className="text-xs text-gray-500">Company No. 12345678 • Registered in England and Wales</p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
                            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                            <span className="text-gray-700">•</span>
                            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                            <span className="text-gray-700">•</span>
                            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
                            <span className="text-gray-700">•</span>
                            <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
