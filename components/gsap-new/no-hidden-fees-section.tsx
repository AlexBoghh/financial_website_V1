'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, ArrowDownUp, ChevronDown } from 'lucide-react'
import { GB, US, EU, CA, AU, JP, CH, IN } from 'country-flag-icons/react/3x2'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'

gsap.registerPlugin(ScrollTrigger)

// Currency data with exchange rates (relative to GBP)
const currencies = [
    { code: 'GBP', name: 'British Pound', flag: GB, rate: 1, symbol: '£' },
    { code: 'USD', name: 'US Dollar', flag: US, rate: 1.27, symbol: '$' },
    { code: 'EUR', name: 'Euro', flag: EU, rate: 1.17, symbol: '€' },
    { code: 'CAD', name: 'Canadian Dollar', flag: CA, rate: 1.71, symbol: 'CA$' },
    { code: 'AUD', name: 'Australian Dollar', flag: AU, rate: 1.95, symbol: 'A$' },
    { code: 'JPY', name: 'Japanese Yen', flag: JP, rate: 191.5, symbol: '¥' },
    { code: 'CHF', name: 'Swiss Franc', flag: CH, rate: 1.12, symbol: 'CHF' },
    { code: 'INR', name: 'Indian Rupee', flag: IN, rate: 106.8, symbol: '₹' },
]

export default function NoHiddenFeesSection() {
    const [sendAmount, setSendAmount] = useState(1000)
    const [sendCurrency, setSendCurrency] = useState(currencies[0]) // GBP
    const [receiveCurrency, setReceiveCurrency] = useState(currencies[1]) // USD
    const [showSendDropdown, setShowSendDropdown] = useState(false)
    const [showReceiveDropdown, setShowReceiveDropdown] = useState(false)
    const calculatorRef = useRef<HTMLDivElement>(null)
    const sectionRef = useRef<HTMLElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)

    // Calculate exchange rate between two currencies
    const exchangeRate = receiveCurrency.rate / sendCurrency.rate
    const receiveAmount = sendAmount * exchangeRate
    const commission = sendAmount * 0.0062

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (calculatorRef.current && !calculatorRef.current.contains(event.target as Node)) {
                setShowSendDropdown(false)
                setShowReceiveDropdown(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // GSAP animations
    useEffect(() => {
        if (prefersReducedMotion()) return

        const ctx = gsap.context(() => {
            // Set initial states
            gsap.set(textRef.current, { opacity: 0, x: -50 })
            gsap.set(cardRef.current, { opacity: 0, y: 50, scale: 0.95 })

            // Animate text from left
            gsap.to(textRef.current, {
                opacity: 1,
                x: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            })

            // Animate card from bottom with scale
            gsap.to(cardRef.current, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                ease: 'back.out(1.2)',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                    toggleActions: 'play none none none',
                },
            })
        }, sectionRef)

        return () => {
            ctx.revert()
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <section ref={sectionRef} className="relative py-24 md:py-32 bg-transparent overflow-hidden">

            <div className="relative container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                    {/* Left Side - Text Content */}
                    <div ref={textRef} className="text-left space-y-8">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight uppercase">
                            Send money globally for less
                        </h2>

                        <p className="text-lg md:text-xl text-white/90 leading-relaxed font-medium max-w-xl">
                            Save up to <strong className="font-black">8 times more</strong> on international
                            transfers, with commissions as low as <strong className="font-black">0.1%</strong>.
                        </p>

                        <div className="pt-4">
                            <Button
                                size="lg"
                                className="bg-[#1A1A1A] hover:bg-[#0A0A0A] text-white text-lg px-10 py-6 rounded-full font-bold shadow-2xl hover:shadow-3xl transition-all hover:scale-105">
                                Discover How to Send Money
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    </div>

                    {/* Right Side - Calculator Card */}
                    <div ref={calculatorRef} className="w-full max-w-lg mx-auto lg:mx-0">
                        <div ref={cardRef} className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 space-y-6">
                            {/* Decorative gradient accent - top */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#AE0059] via-[#D84B7F] to-[#FB9D0C] rounded-t-2xl" />

                            {/* Subtle glow effect */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#AE0059]/10 rounded-full blur-3xl" />
                            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#FB9D0C]/10 rounded-full blur-3xl" />

                            {/* Header - Exchange Rate */}
                            <div className="relative text-center pb-6 border-b border-gray-200/50">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full mb-3">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-xs font-bold text-green-700 uppercase tracking-wider">
                                        Live Rate
                                    </span>
                                </div>
                                <div className="text-3xl md:text-4xl font-black text-[#1A1A1A]">
                                    1 {sendCurrency.code} = {exchangeRate.toFixed(4)} {receiveCurrency.code}
                                </div>
                            </div>

                            {/* Send Amount */}
                            <div className="relative space-y-3">
                                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                                    You send
                                </label>
                                <div className="relative flex items-center gap-3 p-5 rounded-2xl border-2 border-gray-200 focus-within:border-[#AE0059] focus-within:shadow-lg focus-within:shadow-[#AE0059]/10 transition-all bg-white">
                                    <input
                                        type="number"
                                        value={sendAmount}
                                        onChange={(e) => setSendAmount(Number(e.target.value))}
                                        className="flex-1 min-w-0 text-4xl font-black border-0 bg-transparent focus:outline-none focus:ring-0 p-0 text-[#1A1A1A]"
                                    />
                                    <div className="relative flex-shrink-0">
                                        <button
                                            onClick={() => {
                                                setShowSendDropdown(!showSendDropdown)
                                                setShowReceiveDropdown(false)
                                            }}
                                            className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                                            <sendCurrency.flag className="w-5 h-3.5 rounded-sm object-cover" />
                                            <span className="font-bold text-[#1A1A1A] text-sm">{sendCurrency.code}</span>
                                            <ChevronDown className="w-4 h-4 text-gray-600" />
                                        </button>

                                        {/* Send Currency Dropdown */}
                                        {showSendDropdown && (
                                            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50">
                                                {currencies.map((currency) => (
                                                    <button
                                                        key={currency.code}
                                                        onClick={() => {
                                                            setSendCurrency(currency)
                                                            setShowSendDropdown(false)
                                                        }}
                                                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors">
                                                        <currency.flag className="w-6 h-4 rounded-sm object-cover flex-shrink-0" />
                                                        <div className="flex-1 text-left">
                                                            <div className="font-bold text-sm text-[#1A1A1A]">{currency.code}</div>
                                                            <div className="text-xs text-gray-500">{currency.name}</div>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Exchange Icon */}
                            <div className="flex justify-center -my-2">
                                <button
                                    onClick={() => {
                                        const temp = sendCurrency
                                        setSendCurrency(receiveCurrency)
                                        setReceiveCurrency(temp)
                                    }}
                                    className="w-10 h-10 bg-[#1A1A1A] hover:bg-[#0A0A0A] rounded-full flex items-center justify-center transition-all hover:scale-110">
                                    <ArrowDownUp className="w-5 h-5 text-white" strokeWidth={2.5} />
                                </button>
                            </div>

                            {/* Receive Amount */}
                            <div className="relative space-y-3">
                                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                                    Recipient gets
                                </label>
                                <div className="relative flex items-center gap-3 p-5 rounded-2xl border-2 border-gray-200 bg-gradient-to-br from-gray-50 to-white">
                                    <span className="flex-1 min-w-0 text-4xl font-black text-[#1A1A1A]">
                                        {receiveAmount.toLocaleString('en-US', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                    <div className="relative flex-shrink-0">
                                        <button
                                            onClick={() => {
                                                setShowReceiveDropdown(!showReceiveDropdown)
                                                setShowSendDropdown(false)
                                            }}
                                            className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
                                            <receiveCurrency.flag className="w-5 h-3.5 rounded-sm object-cover" />
                                            <span className="font-bold text-[#1A1A1A] text-sm">{receiveCurrency.code}</span>
                                            <ChevronDown className="w-4 h-4 text-gray-600" />
                                        </button>

                                        {/* Receive Currency Dropdown */}
                                        {showReceiveDropdown && (
                                            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50">
                                                {currencies.map((currency) => (
                                                    <button
                                                        key={currency.code}
                                                        onClick={() => {
                                                            setReceiveCurrency(currency)
                                                            setShowReceiveDropdown(false)
                                                        }}
                                                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors">
                                                        <currency.flag className="w-6 h-4 rounded-sm object-cover flex-shrink-0" />
                                                        <div className="flex-1 text-left">
                                                            <div className="font-bold text-sm text-[#1A1A1A]">{currency.code}</div>
                                                            <div className="text-xs text-gray-500">{currency.name}</div>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Fee Breakdown */}
                            <div className="relative pt-6 border-t border-gray-200/50 space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600 font-medium">Transfer Fee</span>
                                    <span className="font-bold text-[#1A1A1A]">
                                        {commission.toFixed(2)} {sendCurrency.code}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 font-medium">Total Amount</span>
                                    <span className="text-lg font-black text-[#1A1A1A]">
                                        {(sendAmount + commission).toFixed(2)} {sendCurrency.code}
                                    </span>
                                </div>
                            </div>

                            {/* Arrival Time */}
                            <div className="relative text-center py-4 px-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100">
                                <p className="text-sm text-gray-700">
                                    Arrives in <strong className="text-green-700 font-black">~10 hours</strong>
                                </p>
                            </div>

                            {/* CTA Button */}
                            <Button className="relative w-full py-7 rounded-2xl font-bold bg-gradient-to-r from-[#AE0059] to-[#D84B7F] hover:from-[#9A004D] hover:to-[#C23A6E] text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] text-lg">
                                Continue
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
