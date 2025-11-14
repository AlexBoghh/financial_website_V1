'use client'

import { Users, DollarSign, Globe2, Shield } from 'lucide-react'

const stats = [
    {
        icon: Users,
        value: '5M+',
        label: 'Active Users',
        description: 'Trusted worldwide',
    },
    {
        icon: DollarSign,
        value: '$15B+',
        label: 'Transferred',
        description: 'Safely processed',
    },
    {
        icon: Globe2,
        value: '200+',
        label: 'Countries',
        description: 'Global coverage',
    },
    {
        icon: Shield,
        value: '99.9%',
        label: 'Uptime',
        description: 'Always available',
    },
]

export default function TrustStatsSection() {
    return (
        <section className="relative py-20 md:py-24 bg-white border-t border-b border-gray-100">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="text-center space-y-3 group">
                                {/* Icon */}
                                <div className="flex justify-center">
                                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-[#1A1A1A] transition-colors duration-300">
                                        <stat.icon className="w-6 h-6 text-[#1A1A1A] group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                                    </div>
                                </div>

                                {/* Value */}
                                <div className="text-4xl md:text-5xl font-black text-[#1A1A1A]">
                                    {stat.value}
                                </div>

                                {/* Label */}
                                <div>
                                    <div className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                                        {stat.label}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {stat.description}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
