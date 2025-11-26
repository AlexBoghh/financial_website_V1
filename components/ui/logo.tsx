import Image from 'next/image'

export default function Logo({ className = "" }: { className?: string }) {
    return (
        <Image
            src="/usi_logo_svg.svg"
            alt="USI Logo"
            width={40}
            height={40}
            className={className}
            priority
        />
    )
}
