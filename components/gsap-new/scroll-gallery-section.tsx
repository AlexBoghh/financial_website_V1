'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/gsap-utils'

gsap.registerPlugin(ScrollTrigger)

// Financial services themed content
const textSections = [
    { text: 'TRUSTED WORLDWIDE', color: '#AE0059' },
    { text: 'SECURE TRANSFERS', color: '#1A1A1A' },
]

const galleries = [
    {
        images: [
            {
                src: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1240&h=874&fit=crop',
                alt: 'Team collaboration in modern office',
            },
            {
                src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1240&h=874&fit=crop',
                alt: 'Business handshake partnership',
            },
            {
                src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1240&h=874&fit=crop',
                alt: 'Financial charts and analytics',
            },
        ],
    },
    {
        images: [
            {
                src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1240&h=874&fit=crop',
                alt: 'Global business connections',
            },
            {
                src: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1240&h=874&fit=crop',
                alt: 'Mobile banking app',
            },
            {
                src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1240&h=874&fit=crop',
                alt: 'Data visualization dashboard',
            },
            {
                src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1240&h=874&fit=crop',
                alt: 'Professional workspace',
            },
        ],
    },
]

export default function ScrollGallerySection() {
    const sectionRefs = useRef<(HTMLElement | null)[]>([])

    useEffect(() => {
        if (prefersReducedMotion()) return

        // Wait for DOM and images to be ready
        const timer = setTimeout(() => {
            const sections = sectionRefs.current.filter(Boolean)

            sections.forEach((section, index) => {
                const wrapper = section?.querySelector('.scroll-wrapper') as HTMLElement
                if (!wrapper || !section) return

                // Alternate direction for each section (not based on text/gallery)
                const [x, xEnd] = index % 2 === 0
                    ? [wrapper.scrollWidth * -1, 0]
                    : ['100%', (wrapper.scrollWidth - section.offsetWidth) * -1]

                gsap.fromTo(
                    wrapper,
                    { x },
                    {
                        x: xEnd,
                        ease: 'none',
                        force3D: true,
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.5,
                            invalidateOnRefresh: true,
                        },
                    }
                )
            })

            // Refresh ScrollTrigger after setup
            ScrollTrigger.refresh()
        }, 100)

        return () => {
            clearTimeout(timer)
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
    }, [])

    return (
        <div className="relative bg-white overflow-hidden">
            {/* Text Section 1 - Repeat text for readability */}
            <section
                ref={(el) => {
                    sectionRefs.current[0] = el
                }}
                className="text-section py-12 md:py-20">
                <div className="scroll-wrapper flex items-center whitespace-nowrap gap-32" style={{ willChange: 'transform' }}>
                    {[...Array(3)].map((_, i) => (
                        <h2
                            key={i}
                            className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-black leading-none"
                            style={{ color: textSections[0].color }}>
                            {textSections[0].text}
                        </h2>
                    ))}
                </div>
            </section>

            {/* Gallery 1 - Repeat images for continuous scroll */}
            <section
                ref={(el) => {
                    sectionRefs.current[1] = el
                }}
                className="gallery-section pb-4">
                <ul className="scroll-wrapper flex" style={{ willChange: 'transform' }}>
                    {[...galleries[0].images, ...galleries[0].images].map((image, idx) => (
                        <li key={idx} className="flex-shrink-0 w-[500px] md:w-[60vw] lg:w-[800px] pr-4">
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-auto rounded-2xl shadow-lg object-cover"
                                style={{ aspectRatio: '1240/874' }}
                            />
                        </li>
                    ))}
                </ul>
            </section>

            {/* Text Section 2 - Repeat text for readability */}
            <section
                ref={(el) => {
                    sectionRefs.current[2] = el
                }}
                className="text-section py-12 md:py-20">
                <div className="scroll-wrapper flex items-center whitespace-nowrap gap-32" style={{ willChange: 'transform' }}>
                    {[...Array(3)].map((_, i) => (
                        <h2
                            key={i}
                            className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-black leading-none"
                            style={{ color: textSections[1].color }}>
                            {textSections[1].text}
                        </h2>
                    ))}
                </div>
            </section>

            {/* Gallery 2 - Repeat images for continuous scroll */}
            <section
                ref={(el) => {
                    sectionRefs.current[3] = el
                }}
                className="gallery-section pb-4">
                <ul className="scroll-wrapper flex" style={{ willChange: 'transform' }}>
                    {[...galleries[1].images, ...galleries[1].images].map((image, idx) => (
                        <li key={idx} className="flex-shrink-0 w-[500px] md:w-[60vw] lg:w-[800px] pr-4">
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-auto rounded-2xl shadow-lg object-cover"
                                style={{ aspectRatio: '1240/874' }}
                            />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
