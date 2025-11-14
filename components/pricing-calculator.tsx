'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function PricingCalculatorSection() {
    const [amount, setAmount] = useState('1000')
    const [fromCurrency, setFromCurrency] = useState('USD')
    const [toCurrency, setToCurrency] = useState('EUR')

    const exchangeRate = 0.92 // Mock rate
    const calculatedAmount = (parseFloat(amount) * exchangeRate).toFixed(2)

    const comparison = [
        { feature: 'Transfer Fee', you: '$0', banks: '$25-50' },
        { feature: 'Exchange Rate Markup', you: '0%', banks: '3-5%' },
        { feature: 'Total Cost', you: '$0', banks: '$50-80' },
        { feature: 'Delivery Time', you: 'Instant', banks: '3-5 days' },
    ]

    return (
        <section className="py-20 md:py-32">
            <div className="mx-auto max-w-6xl px-6">
                {/* Header */}
                <div className="text-center space-y-6 mb-20">
                    <h2 className="text-4xl font-bold md:text-5xl">Transparent Pricing</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                        No hidden fees. No surprises. See exactly how much you save.
                    </p>
                </div>

                {/* Calculator & Comparison */}
                <div className="grid gap-16 lg:grid-cols-2">
                    {/* Calculator */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold">Calculate Your Savings</h3>

                        <div className="space-y-8">
                            <div>
                                <label className="block text-sm text-muted-foreground mb-3">You send</label>
                                <div className="flex gap-3">
                                    <input
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="flex-1 border-b bg-transparent px-2 py-3 text-2xl font-semibold outline-none focus:border-primary transition-colors"
                                        placeholder="1000"
                                    />
                                    <select
                                        value={fromCurrency}
                                        onChange={(e) => setFromCurrency(e.target.value)}
                                        className="border-b bg-transparent px-2 py-3 text-lg outline-none focus:border-primary transition-colors">
                                        <option>USD</option>
                                        <option>GBP</option>
                                        <option>EUR</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-muted-foreground mb-3">They receive</label>
                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        value={calculatedAmount}
                                        readOnly
                                        className="flex-1 border-b bg-transparent px-2 py-3 text-2xl font-semibold outline-none"
                                    />
                                    <select
                                        value={toCurrency}
                                        onChange={(e) => setToCurrency(e.target.value)}
                                        className="border-b bg-transparent px-2 py-3 text-lg outline-none focus:border-primary transition-colors">
                                        <option>EUR</option>
                                        <option>GBP</option>
                                        <option>INR</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-6 space-y-3 border-t">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Transfer Fee</span>
                                    <span className="font-medium">$0.00</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Exchange Rate</span>
                                    <span className="font-medium">1 {fromCurrency} = {exchangeRate} {toCurrency}</span>
                                </div>
                                <div className="flex justify-between pt-3 border-t">
                                    <span className="font-semibold">Total Cost</span>
                                    <span className="font-semibold text-primary">$0.00</span>
                                </div>
                            </div>

                            <Button className="w-full h-12" size="lg">
                                Send Money Now
                            </Button>

                            <p className="text-center text-sm text-muted-foreground">
                                0% fees for business accounts
                            </p>
                        </div>
                    </div>

                    {/* Comparison */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold">How We Compare</h3>

                        <div className="space-y-1">
                            {/* Header */}
                            <div className="grid grid-cols-3 gap-4 pb-6 border-b">
                                <div className="text-sm font-medium text-muted-foreground"></div>
                                <div className="text-sm font-medium text-center">GlobalPay</div>
                                <div className="text-sm font-medium text-center text-muted-foreground">Banks</div>
                            </div>

                            {/* Rows */}
                            {comparison.map((row, idx) => (
                                <div
                                    key={idx}
                                    className="grid grid-cols-3 gap-4 py-5 border-b last:border-0">
                                    <div className="text-sm">{row.feature}</div>
                                    <div className="text-center font-semibold text-primary">
                                        {row.you}
                                    </div>
                                    <div className="text-center text-sm text-muted-foreground">
                                        {row.banks}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-6">
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                Save up to <span className="font-semibold text-foreground">$80 per transaction</span> compared to traditional banks.
                                Based on sending $1,000.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-16 text-center">
                    <p className="text-xs text-muted-foreground">
                        Rates are indicative and may vary. Real-time rates shown at checkout.
                    </p>
                </div>
            </div>
        </section>
    )
}
