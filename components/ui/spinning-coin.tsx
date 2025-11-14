'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'

gsap.registerPlugin(Draggable)

interface SpinningCoinProps {
    className?: string
    autoSpin?: boolean
}

export default function SpinningCoin({ className = '', autoSpin = true }: SpinningCoinProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const widgetRef = useRef<HTMLDivElement>(null)
    const [isLoading, setIsLoading] = useState(true)

    const totalFrames = 260
    const fps = 100
    const imagesRef = useRef<HTMLImageElement[]>([])
    const currentFrameRef = useRef(0)
    const newFrameRef = useRef(0)
    const intervalRef = useRef<NodeJS.Timeout | null>(null)
    const isDragActiveRef = useRef(false)
    const startDragFrameRef = useRef(0)

    useEffect(() => {
        // Preload images
        const preloadImages = async () => {
            const images: HTMLImageElement[] = []

            for (let i = 0; i <= totalFrames; i++) {
                images[i] = new Image()
                images[i].src = `https://www.cerpow.com/coin/${i.toString().padStart(4, '0')}.png`

                if (i === totalFrames) {
                    images[i].onload = () => {
                        imagesRef.current = images
                        setIsLoading(false)
                    }
                }
            }
        }

        preloadImages()
    }, [])

    useEffect(() => {
        if (isLoading || !canvasRef.current) return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let startTime = Date.now()
        let animationFrameId: number

        // Animation loop
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate)
            const now = Date.now()
            const elapsed = now - startTime

            if (elapsed > 1000 / fps) {
                startTime = now - (elapsed % 1000) / fps

                if (currentFrameRef.current !== newFrameRef.current) {
                    ctx.clearRect(0, 0, canvas.width, canvas.height)
                    ctx.drawImage(
                        imagesRef.current[currentFrameRef.current],
                        canvas.width * 0.5 - 210,
                        0,
                        canvas.width - 200,
                        canvas.height - 200
                    )
                    newFrameRef.current = currentFrameRef.current
                }
            }
        }

        // Reset frame within bounds
        const resetWithinBounds = (frame: number) => {
            const value = frame % totalFrames
            return value < 0 ? Math.floor(totalFrames + value) : Math.floor(value)
        }

        // Auto play function
        const autoPlay = () => {
            isDragActiveRef.current = false
            startDragFrameRef.current = 0

            if (intervalRef.current) clearInterval(intervalRef.current)

            intervalRef.current = setInterval(() => {
                currentFrameRef.current = resetWithinBounds(currentFrameRef.current + 1)
            }, 20)
        }

        // Start animation
        animate()

        // Setup draggable - track drag position but don't move element
        if (widgetRef.current && autoSpin) {
            let dragStartX = 0
            let dragCurrentX = 0

            const draggable = Draggable.create(widgetRef.current, {
                type: 'x',
                inertia: true,
                allowContextMenu: true,
                minimumMovement: 0,
                throwResistance: 2200,
                dragResistance: 0.6,
                minDuration: 0.3,
                maxDuration: 1.5,
                onPress: function () {
                    if (isDragActiveRef.current) return
                    isDragActiveRef.current = true
                    if (intervalRef.current) clearInterval(intervalRef.current)
                    startDragFrameRef.current = currentFrameRef.current
                    dragStartX = this.x
                },
                onDrag: function () {
                    dragCurrentX = this.x
                    currentFrameRef.current = resetWithinBounds(startDragFrameRef.current + (dragCurrentX - dragStartX))
                    // Reset position to prevent actual movement
                    gsap.set(widgetRef.current, { x: 0 })
                },
                onThrowUpdate: function () {
                    dragCurrentX = this.x
                    currentFrameRef.current = resetWithinBounds(startDragFrameRef.current + (dragCurrentX - dragStartX))
                    // Reset position to prevent actual movement
                    gsap.set(widgetRef.current, { x: 0 })
                },
                onThrowComplete: function () {
                    gsap.set(widgetRef.current, { x: 0 })
                    setTimeout(autoPlay, 50)
                },
                onRelease: function () {
                    gsap.set(widgetRef.current, { x: 0 })
                    if (draggable[0].isThrowing) return
                    autoPlay()
                }
            })

            autoPlay()

            return () => {
                if (animationFrameId) cancelAnimationFrame(animationFrameId)
                if (intervalRef.current) clearInterval(intervalRef.current)
                draggable[0].kill()
            }
        } else {
            if (autoSpin) autoPlay()

            return () => {
                if (animationFrameId) cancelAnimationFrame(animationFrameId)
                if (intervalRef.current) clearInterval(intervalRef.current)
            }
        }
    }, [isLoading, autoSpin])

    if (isLoading) {
        return (
            <div className={`flex items-center justify-center ${className}`}>
                <div className="w-12 h-12 border-4 border-gray-200 border-t-[#AE0059] rounded-full animate-spin" />
            </div>
        )
    }

    return (
        <div ref={widgetRef} className={`relative ${className}`}>
            <canvas
                ref={canvasRef}
                width="600"
                height="600"
                className="w-full h-auto select-none"
                style={{
                    filter: 'drop-shadow(10px 20px 15px rgba(0, 0, 0, 0.2))'
                }}
            />
        </div>
    )
}
