export default function ComponentSelector() {
    const featuresOptions = [
        { name: 'features-6', description: 'Features block variant 6' },
        { name: 'features-7', description: 'Features block variant 7' },
        { name: 'features-10', description: 'Features with cards and circular UI' },
        { name: 'features-11', description: 'Features with grid layout and images' },
        { name: 'features-12', description: 'Features with accordion and animated images' },
    ]

    const pricingOptions = [
        { name: 'comparator-1', description: 'Pricing comparator table' },
        { name: 'pricing-1', description: 'Pricing section variant 1' },
        { name: 'pricing-2', description: 'Pricing section variant 2' },
        { name: 'pricing-3', description: 'Pricing section variant 3' },
        { name: 'pricing-4', description: 'Pricing section variant 4' },
        { name: 'pricing-5', description: 'Pricing section variant 5' },
    ]

    return (
        <section className="py-16 md:py-32 bg-muted/30">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-3xl font-bold mb-8">Choose Your Components</h2>

                <div className="space-y-12">
                    {/* Features/How It Works Options */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-4 text-primary">
                            How It Works Section Options
                        </h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {featuresOptions.map((option) => (
                                <div
                                    key={option.name}
                                    className="rounded-lg border bg-card p-6 hover:border-primary transition-colors cursor-pointer">
                                    <h4 className="font-semibold text-lg mb-2">{option.name}</h4>
                                    <p className="text-sm text-muted-foreground">{option.description}</p>
                                    <div className="mt-4">
                                        <code className="text-xs bg-muted px-2 py-1 rounded">
                                            npx shadcn@latest add @tailark/{option.name}
                                        </code>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pricing Options */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-4 text-primary">
                            Pricing/Comparison Section Options
                        </h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {pricingOptions.map((option) => (
                                <div
                                    key={option.name}
                                    className="rounded-lg border bg-card p-6 hover:border-primary transition-colors cursor-pointer">
                                    <h4 className="font-semibold text-lg mb-2">{option.name}</h4>
                                    <p className="text-sm text-muted-foreground">{option.description}</p>
                                    <div className="mt-4">
                                        <code className="text-xs bg-muted px-2 py-1 rounded">
                                            npx shadcn@latest add @tailark/{option.name}
                                        </code>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-12 p-6 rounded-lg bg-primary/10 border border-primary/20">
                    <h4 className="font-semibold mb-2">Instructions:</h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Visit <a href="https://www.tailus.io/blocks" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Tailus Blocks</a> to preview each component</li>
                        <li>Search for the component name (e.g., "features-6" or "comparator-1")</li>
                        <li>Choose which ones you want</li>
                        <li>Tell me which components to install and I'll add them to your page</li>
                    </ol>
                </div>
            </div>
        </section>
    )
}
