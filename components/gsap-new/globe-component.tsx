'use client'

import { useEffect, useRef } from 'react'
import createGlobe from 'cobe'

export default function GlobeComponent() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let phi = 0
    let width = 0
    const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth)
    window.addEventListener('resize', onResize)
    onResize()

    if (!canvasRef.current) return

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 0,
      diffuse: 3,
      mapSamples: 16000,
      mapBrightness: 1.2,
      baseColor: [1, 1, 1],
      markerColor: [174 / 255, 0 / 255, 89 / 255], // Brand color #AE0059
      glowColor: [0.8, 0.8, 0.8],
      markers: [
        // Major financial hubs
        { location: [51.5074, -0.1278], size: 0.08 }, // London
        { location: [40.7128, -74.006], size: 0.08 }, // New York
        { location: [35.6762, 139.6503], size: 0.07 }, // Tokyo
        { location: [48.8566, 2.3522], size: 0.06 }, // Paris
        { location: [52.52, 13.405], size: 0.06 }, // Berlin
        { location: [1.3521, 103.8198], size: 0.06 }, // Singapore
        { location: [22.3193, 114.1694], size: 0.06 }, // Hong Kong
        { location: [37.7749, -122.4194], size: 0.06 }, // San Francisco
        { location: [-33.8688, 151.2093], size: 0.06 }, // Sydney
        { location: [55.7558, 37.6173], size: 0.05 }, // Moscow
        { location: [19.076, 72.8777], size: 0.05 }, // Mumbai
        { location: [-23.5505, -46.6333], size: 0.05 }, // São Paulo
      ],
      onRender: (state) => {
        state.phi = phi
        phi += 0.003
        state.width = width * 2
        state.height = width * 2
      },
    })

    setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = '1'
      }
    }, 100)

    return () => {
      globe.destroy()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div
      className="globe-container relative opacity-0 -mt-16 md:mt-0"
      style={{
        zIndex: 10,
      }}
      suppressHydrationWarning
    >
      <div className="w-full max-w-[600px] mx-auto" style={{ aspectRatio: '1' }}>
        <canvas
          ref={canvasRef}
          className="opacity-0 transition-opacity duration-1000"
          style={{
            width: '100%',
            height: '100%',
            aspectRatio: '1',
            display: 'block',
          }}
        />
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-radial from-[#AE0059]/5 to-transparent rounded-full blur-2xl" />
      </div>
    </div>
  )
}
