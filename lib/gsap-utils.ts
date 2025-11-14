import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * GSAP Utilities for GlobalPay Landing Page
 * Professional, business-focused animation configurations
 */

// Standard easing curves for professional animations
export const easing = {
  smooth: 'power2.out',
  strong: 'power3.out',
  elastic: 'elastic.out(1, 0.3)',
  back: 'back.out(1.7)',
  expo: 'expo.out',
}

// Standard durations for consistency
export const duration = {
  fast: 0.3,
  normal: 0.6,
  slow: 1.0,
  slower: 1.5,
}

// ScrollTrigger defaults for business content
export const scrollTriggerDefaults = {
  start: 'top 80%',
  end: 'top 20%',
  toggleActions: 'play none none reverse',
}

/**
 * Animated counter utility
 * Animates numbers from 0 to target value with formatting
 */
export const animateCounter = (
  element: HTMLElement,
  target: number,
  options: {
    duration?: number
    decimals?: number
    prefix?: string
    suffix?: string
    separator?: boolean
  } = {}
) => {
  const {
    duration = 2,
    decimals = 0,
    prefix = '',
    suffix = '',
    separator = true,
  } = options

  const obj = { value: 0 }

  gsap.to(obj, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      let formatted = obj.value.toFixed(decimals)

      // Add thousand separator if enabled
      if (separator) {
        formatted = Number(formatted).toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      }

      element.textContent = `${prefix}${formatted}${suffix}`
    },
  })
}

/**
 * Batch reveal animation for multiple elements
 * Optimized for performance with ScrollTrigger.batch
 */
export const setupBatchReveal = (
  selector: string,
  options: {
    y?: number
    opacity?: number
    scale?: number
    stagger?: number
    duration?: number
    ease?: string
  } = {}
) => {
  const {
    y = 60,
    opacity = 0,
    scale = 1,
    stagger = 0.15,
    duration = 0.8,
    ease = 'power3.out',
  } = options

  ScrollTrigger.batch(selector, {
    onEnter: (elements) => {
      gsap.fromTo(
        elements,
        { y, opacity, scale: scale < 1 ? scale : 1 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration,
          ease,
          stagger,
          force3D: true,
          clearProps: 'transform,opacity',
        }
      )
    },
    start: 'top 85%',
  })
}

/**
 * Parallax effect utility
 * Creates smooth background parallax on scroll
 */
export const setupParallax = (
  element: HTMLElement,
  speed: number = 0.5,
  triggerElement?: HTMLElement
) => {
  gsap.to(element, {
    y: () => -window.innerHeight * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: triggerElement || element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      invalidateOnRefresh: true,
    },
  })
}

/**
 * Staggered timeline entrance
 * For hero sections with multiple elements appearing in sequence
 */
export const createEntranceTimeline = (
  elements: (HTMLElement | null)[],
  options: {
    stagger?: number
    overlap?: number
    ease?: string
  } = {}
) => {
  const { stagger = 0.2, overlap = 0.3, ease = 'power2.out' } = options

  const tl = gsap.timeline({
    defaults: { ease },
  })

  elements.forEach((element, index) => {
    if (element) {
      const position = index === 0 ? 0 : `-=${overlap}`
      tl.from(
        element,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
          force3D: true,
        },
        position
      )
    }
  })

  return tl
}

/**
 * Cleanup utility for ScrollTrigger instances
 * Call in useEffect cleanup to prevent memory leaks
 */
export const cleanupScrollTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
}

/**
 * Refresh ScrollTrigger after layout changes
 * Useful after images load or dynamic content appears
 */
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh()
}

/**
 * Check if user prefers reduced motion
 * Returns true if user has motion sensitivity
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Create GSAP context for scoped animations
 * Ensures animations only affect elements within the container
 */
export const createGsapContext = (
  container: React.RefObject<HTMLElement>,
  callback: () => void
) => {
  if (!container.current) return null
  return gsap.context(callback, container)
}
