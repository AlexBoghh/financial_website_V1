import Image from 'next/image'

const PaymentsTable = () => {
    const payments = [
        { status: 'Success', email: 'ken95@yahoo.com', amount: '$316.00' },
        { status: 'Success', email: 'abe45@gmail.com', amount: '$242.00' },
        { status: 'Processing', email: 'monserrat44@gmail.com', amount: '$837.00' },
        { status: 'Failed', email: 'carmella@hotmail.com', amount: '$721.00' },
    ]

    return (
        <div className="rounded-2xl border bg-card p-6 shadow-lg">
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold">Payments</h3>
                    <p className="text-muted-foreground text-sm">Manage your payments.</p>
                </div>

                <input
                    type="text"
                    placeholder="Filter emails..."
                    className="bg-muted w-full rounded-lg border-0 px-3 py-2 text-sm outline-none"
                />

                <div className="space-y-2">
                    <div className="text-muted-foreground grid grid-cols-[auto_1fr_auto] gap-4 px-4 py-2 text-xs font-medium">
                        <span>Status</span>
                        <span>Email ↕</span>
                        <span>Amount</span>
                    </div>

                    {payments.map((payment, idx) => (
                        <div
                            key={idx}
                            className="hover:bg-muted/50 grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-lg border px-4 py-3 transition-colors">
                            <div className="flex items-center gap-2">
                                <div
                                    className={`size-2 rounded-full ${
                                        payment.status === 'Success'
                                            ? 'bg-green-500'
                                            : payment.status === 'Processing'
                                              ? 'bg-blue-500'
                                              : 'bg-red-500'
                                    }`}
                                />
                                <span className="text-sm">{payment.status}</span>
                            </div>
                            <span className="text-muted-foreground text-sm">{payment.email}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{payment.amount}</span>
                                <button className="text-muted-foreground hover:text-foreground">⋯</button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-muted-foreground flex items-center justify-between pt-2 text-xs">
                    <span>1 of 4 row(s) selected.</span>
                    <div className="flex gap-2">
                        <button className="hover:text-foreground">Previous</button>
                        <button className="hover:text-foreground">Next</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function ContentSection() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
                <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl">Built for businesses that move money globally.</h2>
                <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
                    <div className="relative mb-6 sm:mb-0">
                        <PaymentsTable />
                    </div>

                    <div className="relative space-y-4">
                        <p className="text-muted-foreground">
                            Our platform is more than just payments. <span className="text-accent-foreground font-bold">It's a complete financial infrastructure</span> — from payouts to banking solutions.
                        </p>
                        <p className="text-muted-foreground">We provide the APIs, tools, and support that enable businesses to send money worldwide in minutes, not days. Scale your global operations with confidence.</p>

                        <div className="pt-6">
                            <blockquote className="border-l-4 border-primary pl-4">
                                <p>Switching to this platform transformed how we handle international payments. What used to take days now happens instantly, and our team can focus on growth instead of payment operations.</p>

                                <div className="mt-6 space-y-3">
                                    <cite className="block font-medium">Sarah Chen, CFO</cite>
                                    <div className="text-muted-foreground text-sm">Global Tech Solutions</div>
                                </div>
                            </blockquote>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
