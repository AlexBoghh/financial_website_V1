import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ArrowRightLeft, Globe, DollarSign, CheckCircle, Clock, TrendingUp } from 'lucide-react'
import { ReactNode } from 'react'

export default function Features() {
    return (
        <section className="bg-zinc-50 dark:bg-black py-16 md:py-32">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-5xl">
                <div className="mx-auto grid gap-4 lg:grid-cols-2">
                    {/* Card 1: Instant Transfers */}
                    <FeatureCard>
                        <CardHeader className="pb-3">
                            <CardHeading
                                icon={ArrowRightLeft}
                                title="Instant Transfers"
                                description="Send money globally in seconds with real-time processing."
                            />
                        </CardHeader>

                        <div className="relative border-t border-dashed border-zinc-200 dark:border-white/10">
                            <div
                                aria-hidden
                                className="absolute inset-0 dark:[background:radial-gradient(125%_125%_at_50%_0%,transparent_70%,#FB3A7C,#000000_100%)] [background:radial-gradient(125%_125%_at_50%_0%,transparent_70%,#FB3A7C,#ffffff_100%)]"
                            />
                            <div className="p-6 relative">
                                <TransferList />
                            </div>
                        </div>
                    </FeatureCard>

                    {/* Card 2: Global Coverage */}
                    <FeatureCard>
                        <CardHeader className="pb-3">
                            <CardHeading
                                icon={Globe}
                                title="Global Coverage"
                                description="Send to 120+ countries with competitive exchange rates."
                            />
                        </CardHeader>

                        <CardContent>
                            <div className="mask-radial-at-right mask-radial-from-75% mask-radial-[75%_75%] relative">
                                <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-100/50 dark:bg-black/50 backdrop-blur-sm">
                                    <ExchangeRates />
                                </div>
                            </div>
                        </CardContent>
                    </FeatureCard>

                    {/* Full Width Card */}
                    <FeatureCard className="p-6 lg:col-span-2">
                        <p className="mx-auto my-6 max-w-md text-balance text-center text-2xl font-semibold text-zinc-900 dark:text-white">
                            Trusted by thousands of users worldwide for secure money transfers.
                        </p>

                        <div className="flex justify-center gap-6 overflow-hidden">
                            <StatCard
                                label="Transactions"
                                value="50K+"
                                icon={TrendingUp}
                            />

                            <StatCard
                                label="Countries"
                                value="120+"
                                icon={Globe}
                            />

                            <StatCard
                                label="Success Rate"
                                value="99.9%"
                                icon={CheckCircle}
                            />

                            <StatCard
                                label="Avg. Speed"
                                value="<1min"
                                icon={Clock}
                                className="hidden sm:block"
                            />
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </section>
    )
}

// Transfer List Component
const TransferList = () => {
    const transfers = [
        { status: 'success', recipient: 'USD → INR', amount: '$500.00', time: '2m ago' },
        { status: 'success', recipient: 'EUR → PHP', amount: '€350.00', time: '5m ago' },
        { status: 'processing', recipient: 'GBP → PKR', amount: '£200.00', time: '1m ago' },
        { status: 'pending', recipient: 'CAD → BDT', amount: '$425.00', time: 'Just now' },
    ]

    return (
        <div className="space-y-3">
            {transfers.map((transfer, i) => (
                <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <div className={cn(
                            "size-2 rounded-full",
                            transfer.status === 'success' && "bg-green-500",
                            transfer.status === 'processing' && "bg-blue-500 animate-pulse",
                            transfer.status === 'pending' && "bg-yellow-500"
                        )} />
                        <span className="text-zinc-900 dark:text-white/90 font-medium">{transfer.recipient}</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-[#FB3A7C] font-semibold">{transfer.amount}</span>
                        <span className="text-zinc-500 dark:text-white/50 text-sm">{transfer.time}</span>
                    </div>
                </div>
            ))}
        </div>
    )
}

// Exchange Rates Component
const ExchangeRates = () => {
    const rates = [
        { from: 'USD', to: 'INR', rate: '83.45', change: '+0.12%' },
        { from: 'EUR', to: 'PHP', rate: '60.23', change: '+0.08%' },
        { from: 'GBP', to: 'PKR', rate: '355.82', change: '-0.05%' },
        { from: 'CAD', to: 'BDT', rate: '90.15', change: '+0.15%' },
    ]

    return (
        <div className="p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-white/10">
                <span className="text-zinc-500 dark:text-white/60 text-sm">Currency Pair</span>
                <span className="text-zinc-500 dark:text-white/60 text-sm">Rate</span>
            </div>
            {rates.map((rate, i) => (
                <div
                    key={i}
                    className="flex items-center justify-between p-2 rounded hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <span className="text-zinc-900 dark:text-white font-medium">{rate.from}/{rate.to}</span>
                        <span className={cn(
                            "text-xs px-2 py-0.5 rounded-full",
                            rate.change.startsWith('+') ? "bg-green-500/20 text-green-600 dark:text-green-400" : "bg-red-500/20 text-red-600 dark:text-red-400"
                        )}>
                            {rate.change}
                        </span>
                    </div>
                    <span className="text-[#FB3A7C] font-semibold">{rate.rate}</span>
                </div>
            ))}
        </div>
    )
}

// Stat Card Component
interface StatCardProps {
    label: string
    value: string
    icon: any
    className?: string
}

const StatCard = ({ label, value, icon: Icon, className }: StatCardProps) => (
    <div className={className}>
        <div className="bg-gradient-to-b from-zinc-300 dark:from-white/5 to-transparent size-fit rounded-2xl p-px">
            <div className="bg-gradient-to-b from-zinc-100 dark:from-white/5 to-transparent relative flex flex-col items-center justify-center rounded-[15px] p-6 min-w-[120px]">
                <Icon className="size-8 text-[#FB3A7C] mb-3" />
                <div className="text-3xl font-bold text-zinc-900 dark:text-white mb-1">{value}</div>
                <span className="text-zinc-600 dark:text-white/60 text-sm">{label}</span>
            </div>
        </div>
    </div>
)

interface FeatureCardProps {
    children: ReactNode
    className?: string
}

const FeatureCard = ({ children, className }: FeatureCardProps) => (
    <Card className={cn('group relative rounded-none shadow-zinc-950/5 bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-white/10', className)}>
        <CardDecorator />
        {children}
    </Card>
)

const CardDecorator = () => (
    <>
        <span className="absolute -left-px -top-px block size-2 border-l-2 border-t-2 border-[#FB3A7C]"></span>
        <span className="absolute -right-px -top-px block size-2 border-r-2 border-t-2 border-[#FB3A7C]"></span>
        <span className="absolute -bottom-px -left-px block size-2 border-b-2 border-l-2 border-[#FB3A7C]"></span>
        <span className="absolute -bottom-px -right-px block size-2 border-b-2 border-r-2 border-[#FB3A7C]"></span>
    </>
)

interface CardHeadingProps {
    icon: any
    title: string
    description: string
}

const CardHeading = ({ icon: Icon, title, description }: CardHeadingProps) => (
    <div className="p-6">
        <span className="text-zinc-600 dark:text-white/60 flex items-center gap-2">
            <Icon className="size-4 text-[#FB3A7C]" />
            {title}
        </span>
        <p className="mt-8 text-2xl font-semibold text-zinc-900 dark:text-white">{description}</p>
    </div>
)
