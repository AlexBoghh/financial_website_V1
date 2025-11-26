import WorldMap from '@/components/ui/world-map'
import { Globe, Zap, DollarSign, TrendingUp } from 'lucide-react'

export default function GlobalCoverageSection() {
    const dots = [
        {
            start: { lat: 40.7128, lng: -74.0060 }, // New York
            end: { lat: 51.5074, lng: -0.1278 },    // London
        },
        {
            start: { lat: 51.5074, lng: -0.1278 }, // London
            end: { lat: 28.6139, lng: 77.2090 },   // New Delhi
        },
        {
            start: { lat: 1.3521, lng: 103.8198 },  // Singapore
            end: { lat: -33.8688, lng: 151.2093 }, // Sydney
        },
        {
            start: { lat: 35.6762, lng: 139.6503 }, // Tokyo
            end: { lat: 14.5995, lng: 120.9842 },  // Manila
        },
        {
            start: { lat: 25.2048, lng: 55.2708 },  // Dubai
            end: { lat: -1.2921, lng: 36.8219 },   // Nairobi
        },
    ]

    const stats = [
        {
            icon: Globe,
            value: '120+',
            label: 'Countries',
            description: 'Send money to over 120 countries worldwide',
        },
        {
            icon: DollarSign,
            value: '50+',
            label: 'Currencies',
            description: 'Support for all major global currencies',
        },
        {
            icon: Zap,
            value: '<1s',
            label: 'Transfer Speed',
            description: 'Real-time processing in most corridors',
        },
        {
            icon: TrendingUp,
            value: '$5B+',
            label: 'Transferred',
            description: 'Total volume processed annually',
        },
    ]

    const popularCorridors = [
        { from: 'USD', to: 'INR', countries: 'USA → India' },
        { from: 'GBP', to: 'PKR', countries: 'UK → Pakistan' },
        { from: 'EUR', to: 'PHP', countries: 'Europe → Philippines' },
        { from: 'AUD', to: 'VND', countries: 'Australia → Vietnam' },
        { from: 'CAD', to: 'BDT', countries: 'Canada → Bangladesh' },
        { from: 'USD', to: 'MXN', countries: 'USA → Mexico' },
    ]

    return (
        <section className="py-16 md:py-32 bg-muted/30">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <div className="text-center space-y-4 mb-16">
                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <Globe className="size-4" />
                        Global Coverage
                    </div>
                    <h2 className="text-4xl font-bold md:text-5xl">
                        Send Money Anywhere in the World
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Our global network connects you to over 120 countries and 50+ currencies.
                        Send money instantly with competitive exchange rates.
                    </p>
                </div>

                {/* World Map */}
                <div className="rounded-2xl border bg-black p-4 md:p-8 mb-16 overflow-hidden">
                    <WorldMap dots={dots} lineColor="#FB3A7C" />
                </div>

                {/* Stats Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="text-center space-y-3 p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow">
                            <div className="flex justify-center">
                                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <stat.icon className="size-6" />
                                </div>
                            </div>
                            <div className="text-4xl font-bold text-primary">{stat.value}</div>
                            <div className="font-semibold">{stat.label}</div>
                            <p className="text-sm text-muted-foreground">{stat.description}</p>
                        </div>
                    ))}
                </div>

                {/* Popular Corridors */}
                <div className="rounded-2xl border bg-card p-8 md:p-12">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">Popular Payment Corridors</h3>
                        <p className="text-muted-foreground">
                            Instant transfers on our most popular routes
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {popularCorridors.map((corridor, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-between p-4 rounded-lg border hover:border-primary/50 hover:bg-muted/50 transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-lg">{corridor.from}</span>
                                        <svg
                                            className="size-5 text-primary"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M13 7l5 5m0 0l-5 5m5-5H6"
                                            />
                                        </svg>
                                        <span className="font-bold text-lg">{corridor.to}</span>
                                    </div>
                                </div>
                                <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                    {corridor.countries}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-muted-foreground mb-4">
                            Can't find your country?{' '}
                            <a href="/coming-soon" className="text-primary hover:underline font-medium">
                                View full list of supported countries
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
