export default function Logo({ className = "" }: { className?: string }) {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Geometric minimal shape - represents global connectivity */}
            <path
                d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
                fill="#FB3A7C"
                fillOpacity="0.1"
                stroke="#FB3A7C"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M16 10L22 13.5V19.5L16 23L10 19.5V13.5L16 10Z"
                fill="#FB3A7C"
                stroke="#FB3A7C"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <circle
                cx="16"
                cy="16"
                r="3"
                fill="white"
                stroke="#FB3A7C"
                strokeWidth="1.5"
            />
        </svg>
    )
}
