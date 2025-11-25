"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

const codeChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789(){}[]<>;:,._-+=!@#$%^&*|\\/\"'`~?"

export function HeroBanner() {
  const containerRef = useRef<HTMLDivElement>(null)
  const particleCanvasRef = useRef<HTMLCanvasElement>(null)
  const scannerCanvasRef = useRef<HTMLCanvasElement>(null)
  const cardStreamRef = useRef<HTMLDivElement>(null)
  const cardLineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardLineRef.current || !particleCanvasRef.current || !scannerCanvasRef.current) return

    // CardStreamController
    class CardStreamController {
      container: HTMLElement
      cardLine: HTMLElement
      position: number
      velocity: number
      direction: number
      isAnimating: boolean
      isDragging: boolean
      lastTime: number
      lastMouseX: number
      mouseVelocity: number
      friction: number
      minVelocity: number
      containerWidth: number
      cardLineWidth: number

      constructor(container: HTMLElement, cardLine: HTMLElement) {
        this.container = container
        this.cardLine = cardLine
        this.position = 0
        this.velocity = 120
        this.direction = -1
        this.isAnimating = true
        this.isDragging = false
        this.lastTime = 0
        this.lastMouseX = 0
        this.mouseVelocity = 0
        this.friction = 0.95
        this.minVelocity = 30
        this.containerWidth = 0
        this.cardLineWidth = 0

        this.init()
      }

      init() {
        this.populateCardLine()
        this.calculateDimensions()
        this.setupEventListeners()
        this.updateCardPosition()
        this.animate()
        this.startPeriodicUpdates()
      }

      calculateDimensions() {
        this.containerWidth = this.container.offsetWidth
        const cardWidth = 400
        const cardGap = 60
        const cardCount = this.cardLine.children.length
        this.cardLineWidth = (cardWidth + cardGap) * cardCount
      }

      setupEventListeners() {
        this.cardLine.addEventListener("mousedown", (e) => this.startDrag(e))
        document.addEventListener("mousemove", (e) => this.onDrag(e))
        document.addEventListener("mouseup", () => this.endDrag())

        this.cardLine.addEventListener("touchstart", (e) => this.startDrag(e.touches[0]), { passive: false })
        document.addEventListener("touchmove", (e) => this.onDrag(e.touches[0]), { passive: false })
        document.addEventListener("touchend", () => this.endDrag())

        this.cardLine.addEventListener("wheel", (e) => this.onWheel(e))
        this.cardLine.addEventListener("selectstart", (e) => e.preventDefault())
        this.cardLine.addEventListener("dragstart", (e) => e.preventDefault())

        window.addEventListener("resize", () => this.calculateDimensions())
      }

      startDrag(e: MouseEvent | Touch) {
        e.preventDefault()
        this.isDragging = true
        this.isAnimating = false
        this.lastMouseX = e.clientX
        this.mouseVelocity = 0

        const transform = window.getComputedStyle(this.cardLine).transform
        if (transform !== "none") {
          const matrix = new DOMMatrix(transform)
          this.position = matrix.m41
        }

        this.cardLine.style.animation = "none"
        this.cardLine.classList.add("dragging")
        document.body.style.userSelect = "none"
        document.body.style.cursor = "grabbing"
      }

      onDrag(e: MouseEvent | Touch) {
        if (!this.isDragging) return
        e.preventDefault()

        const deltaX = e.clientX - this.lastMouseX
        this.position += deltaX
        this.mouseVelocity = deltaX * 60
        this.lastMouseX = e.clientX

        this.cardLine.style.transform = `translateX(${this.position}px)`
        this.updateCardClipping()
      }

      endDrag() {
        if (!this.isDragging) return

        this.isDragging = false
        this.cardLine.classList.remove("dragging")

        if (Math.abs(this.mouseVelocity) > this.minVelocity) {
          this.velocity = Math.abs(this.mouseVelocity)
          this.direction = this.mouseVelocity > 0 ? 1 : -1
        } else {
          this.velocity = 120
        }

        this.isAnimating = true

        document.body.style.userSelect = ""
        document.body.style.cursor = ""
      }

      animate() {
        const currentTime = performance.now()
        const deltaTime = (currentTime - this.lastTime) / 1000
        this.lastTime = currentTime

        if (this.isAnimating && !this.isDragging) {
          if (this.velocity > this.minVelocity) {
            this.velocity *= this.friction
          } else {
            this.velocity = Math.max(this.minVelocity, this.velocity)
          }

          this.position += this.velocity * this.direction * deltaTime
          this.updateCardPosition()
        }

        requestAnimationFrame(() => this.animate())
      }

      updateCardPosition() {
        const containerWidth = this.containerWidth
        const cardLineWidth = this.cardLineWidth

        if (this.position < -cardLineWidth) {
          this.position = containerWidth
        } else if (this.position > containerWidth) {
          this.position = -cardLineWidth
        }

        this.cardLine.style.transform = `translateX(${this.position}px)`
        this.updateCardClipping()
      }

      onWheel(e: WheelEvent) {
        e.preventDefault()
        const scrollSpeed = 20
        const delta = e.deltaY > 0 ? scrollSpeed : -scrollSpeed
        this.position += delta
        this.updateCardPosition()
        this.updateCardClipping()
      }

      generateCode(width: number, height: number): string {
        const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
        const pick = (arr: string[]) => arr[randInt(0, arr.length - 1)]

        const header = [
          "// Secure Transfer Protocol v2.4",
          "/* Global Payment Network - Encrypted */",
          "const TRANSFER_STATUS = 'secured';",
          "const ENCRYPTION = 'AES-256';",
          "const NETWORK = 'worldwide';",
          "const VISA_VERIFIED = true;",
        ]

        const helpers = [
          "function encryptTransaction(data) { return crypto.encrypt(data); }",
          "function validateTransfer(amount) { return visa.verify(amount); }",
          "const securePayment = () => console.log('Transfer Complete');",
          "function processGlobal(currency) { return fx.convert(currency); }",
        ]

        const transferBlock = (idx: number) => [
          `class SecureTransfer${idx} {`,
          "  constructor(sender, receiver, amount) {",
          "    this.sender = sender; this.receiver = receiver;",
          "    this.amount = amount; this.status = 'pending';",
          "  }",
          "  execute() { this.status = visa.process(this.amount); }",
          "}",
        ]

        const securityBlock = [
          "const security = {",
          "  protocol: 'TLS 1.3',",
          "  verification: 'multi-factor',",
          "  network: 'Visa Global Network',",
          "  encryption: 'end-to-end',",
          "};",
          "",
          "function verifyIdentity(user) {",
          "  return `Verified: ${user.id}`;",
          "  // Real-time fraud protection",
          "}",
        ]

        const paymentBlock = [
          "function initiateTransfer() {",
          "  // Instant global money transfers",
          "  const transaction = visa.create();",
          "  return transaction;",
          "}",
        ]

        const misc = [
          "const rates = { USD: 1.00, EUR: 0.92, GBP: 0.79, JPY: 149.50 };",
          "const speed = { domestic: 'instant', international: '1-2 days' };",
          "const transfer = new SecureTransfer('wallet', 'recipient', 1000);",
          "const verified = true; // Visa verified merchant",
          "visa.on('complete', () => console.log('Funds delivered'));",
          "// Anywhere Anytime - Money Movers",
        ]

        const library: string[] = []
        header.forEach((l) => library.push(l))
        helpers.forEach((l) => library.push(l))
        for (let b = 0; b < 3; b++) transferBlock(b).forEach((l) => library.push(l))
        securityBlock.forEach((l) => library.push(l))
        paymentBlock.forEach((l) => library.push(l))
        misc.forEach((l) => library.push(l))

        for (let i = 0; i < 40; i++) {
          const n1 = randInt(1, 9)
          const n2 = randInt(10, 99)
          library.push(`const txn${i} = visa.transfer(${n1} * ${n2});`)
        }
        for (let i = 0; i < 20; i++) {
          library.push(`if (security.level > ${1 + (i % 3)}) { visa.verify += 1; }`)
        }

        let flow = library.join(" ")
        flow = flow.replace(/\s+/g, " ").trim()
        const totalChars = width * height
        while (flow.length < totalChars + width) {
          const extra = pick(library).replace(/\s+/g, " ").trim()
          flow += " " + extra
        }

        let out = ""
        let offset = 0
        for (let row = 0; row < height; row++) {
          let line = flow.slice(offset, offset + width)
          if (line.length < width) line = line + " ".repeat(width - line.length)
          out += line + (row < height - 1 ? "\n" : "")
          offset += width
        }
        return out
      }

      calculateCodeDimensions(cardWidth: number, cardHeight: number) {
        const fontSize = 11
        const lineHeight = 13
        const charWidth = 6
        const width = Math.floor(cardWidth / charWidth)
        const height = Math.floor(cardHeight / lineHeight)
        return { width, height, fontSize, lineHeight }
      }

      createCardWrapper(index: number): HTMLDivElement {
        const wrapper = document.createElement("div")
        wrapper.className = "card-wrapper"

        const normalCard = document.createElement("div")
        normalCard.className = "card card-normal"

        // Random cardholder names
        const names = [
          "SARAH MITCHELL",
          "JAMES RODRIGUEZ",
          "EMMA CHEN",
          "MICHAEL OKONKWO",
          "LISA ANDERSSON",
          "DAVID KUMAR",
          "MARIA SANTOS",
          "ALEX PETROV",
          "OLIVIA WILLIAMS",
          "THOMAS MUELLER",
        ]

        // Card color schemes
        const cardStyles = [
          { bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", accent: "#e94560" },
          { bg: "linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #2d2d5a 100%)", accent: "#ffd700" },
          { bg: "linear-gradient(135deg, #141e30 0%, #243b55 100%)", accent: "#00d4ff" },
          { bg: "linear-gradient(135deg, #232526 0%, #414345 100%)", accent: "#f5af19" },
        ]

        const style = cardStyles[index % cardStyles.length]
        const name = names[index % names.length]
        const cardNum = `**** **** **** ${String(1000 + ((index * 1234) % 9000)).slice(0, 4)}`
        const expiry = `${String((index % 12) + 1).padStart(2, "0")}/${27 + (index % 4)}`

        // Create card with canvas
        const canvas = document.createElement("canvas")
        canvas.width = 400
        canvas.height = 250
        const ctx = canvas.getContext("2d")
        if (ctx) {
          // Background gradient
          const gradient = ctx.createLinearGradient(0, 0, 400, 250)
          if (index % 4 === 0) {
            gradient.addColorStop(0, "#1a1a2e")
            gradient.addColorStop(0.5, "#16213e")
            gradient.addColorStop(1, "#0f3460")
          } else if (index % 4 === 1) {
            gradient.addColorStop(0, "#0f0f23")
            gradient.addColorStop(0.5, "#1a1a3e")
            gradient.addColorStop(1, "#2d2d5a")
          } else if (index % 4 === 2) {
            gradient.addColorStop(0, "#141e30")
            gradient.addColorStop(1, "#243b55")
          } else {
            gradient.addColorStop(0, "#232526")
            gradient.addColorStop(1, "#414345")
          }
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.roundRect(0, 0, 400, 250, 15)
          ctx.fill()

          // Subtle pattern overlay
          ctx.globalAlpha = 0.05
          for (let i = 0; i < 20; i++) {
            ctx.beginPath()
            ctx.arc(Math.random() * 400, Math.random() * 250, Math.random() * 100 + 50, 0, Math.PI * 2)
            ctx.fillStyle = "#ffffff"
            ctx.fill()
          }
          ctx.globalAlpha = 1

          // Chip
          const chipGradient = ctx.createLinearGradient(30, 80, 80, 130)
          chipGradient.addColorStop(0, "#ffd700")
          chipGradient.addColorStop(0.5, "#ffec8b")
          chipGradient.addColorStop(1, "#daa520")
          ctx.fillStyle = chipGradient
          ctx.beginPath()
          ctx.roundRect(30, 85, 50, 40, 5)
          ctx.fill()

          // Chip lines
          ctx.strokeStyle = "#b8860b"
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(55, 85)
          ctx.lineTo(55, 125)
          ctx.moveTo(30, 105)
          ctx.lineTo(80, 105)
          ctx.stroke()

          // Contactless symbol
          ctx.strokeStyle = "#ffffff"
          ctx.lineWidth = 2
          ctx.globalAlpha = 0.7
          for (let i = 0; i < 3; i++) {
            ctx.beginPath()
            ctx.arc(100, 105, 8 + i * 6, -Math.PI / 4, Math.PI / 4)
            ctx.stroke()
          }
          ctx.globalAlpha = 1

          // Card number
          ctx.font = "600 22px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
          ctx.fillStyle = "#ffffff"
          ctx.letterSpacing = "3px"
          ctx.fillText(cardNum, 30, 165)

          // Expiry label and date
          ctx.font = "400 10px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
          ctx.fillStyle = "rgba(255,255,255,0.6)"
          ctx.fillText("VALID THRU", 30, 190)
          ctx.font = "500 14px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
          ctx.fillStyle = "#ffffff"
          ctx.fillText(expiry, 30, 208)

          // Cardholder name
          ctx.font = "500 14px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
          ctx.fillStyle = "#ffffff"
          ctx.fillText(name, 30, 232)

          // VISA logo
          ctx.font = "bold italic 32px 'Arial', sans-serif"
          ctx.fillStyle = "#ffffff"
          ctx.textAlign = "right"
          ctx.fillText("VISA", 375, 50)
          ctx.textAlign = "left"

          // Holographic stripe effect
          const holoGradient = ctx.createLinearGradient(280, 180, 380, 230)
          holoGradient.addColorStop(0, "rgba(255,255,255,0.1)")
          holoGradient.addColorStop(0.5, "rgba(255,255,255,0.2)")
          holoGradient.addColorStop(1, "rgba(255,255,255,0.1)")
          ctx.fillStyle = holoGradient
          ctx.beginPath()
          ctx.roundRect(280, 185, 100, 50, 5)
          ctx.fill()

          // "DEBIT" or "CREDIT" text
          ctx.font = "500 10px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
          ctx.fillStyle = "rgba(255,255,255,0.8)"
          ctx.textAlign = "right"
          ctx.fillText(index % 2 === 0 ? "DEBIT" : "PLATINUM", 375, 232)
          ctx.textAlign = "left"
        }

        const cardImage = document.createElement("img")
        cardImage.className = "card-image"
        cardImage.src = canvas.toDataURL()
        cardImage.alt = "Visa Card"

        normalCard.appendChild(cardImage)

        const asciiCard = document.createElement("div")
        asciiCard.className = "card card-ascii"

        const asciiContent = document.createElement("div")
        asciiContent.className = "ascii-content"

        const { width, height, fontSize, lineHeight } = this.calculateCodeDimensions(400, 250)
        asciiContent.style.fontSize = fontSize + "px"
        asciiContent.style.lineHeight = lineHeight + "px"
        asciiContent.textContent = this.generateCode(width, height)

        asciiCard.appendChild(asciiContent)
        wrapper.appendChild(normalCard)
        wrapper.appendChild(asciiCard)

        return wrapper
      }

      updateCardClipping() {
        const scannerX = window.innerWidth / 2
        const scannerWidth = 8
        const scannerLeft = scannerX - scannerWidth / 2
        const scannerRight = scannerX + scannerWidth / 2
        let anyScanningActive = false

        document.querySelectorAll(".card-wrapper").forEach((wrapper) => {
          const rect = wrapper.getBoundingClientRect()
          const cardLeft = rect.left
          const cardRight = rect.right
          const cardWidth = rect.width

          const normalCard = wrapper.querySelector(".card-normal") as HTMLElement
          const asciiCard = wrapper.querySelector(".card-ascii") as HTMLElement

          if (cardLeft < scannerRight && cardRight > scannerLeft) {
            anyScanningActive = true
            const scannerIntersectLeft = Math.max(scannerLeft - cardLeft, 0)
            const scannerIntersectRight = Math.min(scannerRight - cardLeft, cardWidth)

            const normalClipRight = (scannerIntersectLeft / cardWidth) * 100
            const asciiClipLeft = (scannerIntersectRight / cardWidth) * 100

            normalCard.style.setProperty("--clip-right", `${normalClipRight}%`)
            asciiCard.style.setProperty("--clip-left", `${asciiClipLeft}%`)

            if (!wrapper.hasAttribute("data-scanned") && scannerIntersectLeft > 0) {
              wrapper.setAttribute("data-scanned", "true")
              const scanEffect = document.createElement("div")
              scanEffect.className = "scan-effect"
              wrapper.appendChild(scanEffect)
              setTimeout(() => {
                if (scanEffect.parentNode) {
                  scanEffect.parentNode.removeChild(scanEffect)
                }
              }, 600)
            }
          } else {
            if (cardRight < scannerLeft) {
              normalCard.style.setProperty("--clip-right", "100%")
              asciiCard.style.setProperty("--clip-left", "100%")
            } else if (cardLeft > scannerRight) {
              normalCard.style.setProperty("--clip-right", "0%")
              asciiCard.style.setProperty("--clip-left", "0%")
            }
            wrapper.removeAttribute("data-scanned")
          }
        })

        if ((window as any).setScannerScanning) {
          ;(window as any).setScannerScanning(anyScanningActive)
        }
      }

      updateAsciiContent() {
        document.querySelectorAll(".ascii-content").forEach((content) => {
          if (Math.random() < 0.15) {
            const { width, height } = this.calculateCodeDimensions(400, 250)
            content.textContent = this.generateCode(width, height)
          }
        })
      }

      populateCardLine() {
        this.cardLine.innerHTML = ""
        const cardsCount = 30
        for (let i = 0; i < cardsCount; i++) {
          const cardWrapper = this.createCardWrapper(i)
          this.cardLine.appendChild(cardWrapper)
        }
      }

      startPeriodicUpdates() {
        setInterval(() => {
          this.updateAsciiContent()
        }, 200)

        const updateClipping = () => {
          this.updateCardClipping()
          requestAnimationFrame(updateClipping)
        }
        updateClipping()
      }
    }

    // ParticleSystem
    class ParticleSystem {
      scene: THREE.Scene
      camera: THREE.OrthographicCamera
      renderer: THREE.WebGLRenderer
      particles: THREE.Points | null
      particleCount: number
      canvas: HTMLCanvasElement
      velocities: Float32Array
      alphas: Float32Array

      constructor(canvas: HTMLCanvasElement) {
        this.scene = new THREE.Scene()
        this.camera = new THREE.OrthographicCamera(-window.innerWidth / 2, window.innerWidth / 2, 125, -125, 1, 1000)
        this.camera.position.z = 100
        this.renderer = new THREE.WebGLRenderer({
          canvas: canvas,
          alpha: true,
          antialias: true,
        })
        this.renderer.setSize(window.innerWidth, 250)
        this.renderer.setClearColor(0x000000, 0)
        this.particles = null
        this.particleCount = 400
        this.velocities = new Float32Array(0)
        this.alphas = new Float32Array(0)
        this.canvas = canvas

        this.createParticles()
        this.animate()

        window.addEventListener("resize", () => this.onWindowResize())
      }

      createParticles() {
        const geometry = new THREE.BufferGeometry()
        const positions = new Float32Array(this.particleCount * 3)
        const colors = new Float32Array(this.particleCount * 3)
        const sizes = new Float32Array(this.particleCount)
        const velocities = new Float32Array(this.particleCount)

        const canvas = document.createElement("canvas")
        canvas.width = 100
        canvas.height = 100
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const half = canvas.width / 2
        const hue = 217

        const gradient = ctx.createRadialGradient(half, half, 0, half, half, half)
        gradient.addColorStop(0.025, "#fff")
        gradient.addColorStop(0.1, `hsl(${hue}, 61%, 33%)`)
        gradient.addColorStop(0.25, `hsl(${hue}, 64%, 6%)`)
        gradient.addColorStop(1, "transparent")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(half, half, half, 0, Math.PI * 2)
        ctx.fill()

        const texture = new THREE.CanvasTexture(canvas)

        for (let i = 0; i < this.particleCount; i++) {
          positions[i * 3] = (Math.random() - 0.5) * window.innerWidth * 2
          positions[i * 3 + 1] = (Math.random() - 0.5) * 250
          positions[i * 3 + 2] = 0

          colors[i * 3] = 1
          colors[i * 3 + 1] = 1
          colors[i * 3 + 2] = 1

          const orbitRadius = Math.random() * 200 + 100
          sizes[i] = (Math.random() * (orbitRadius - 60) + 60) / 8

          velocities[i] = Math.random() * 60 + 30
        }

        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))
        geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1))

        this.velocities = velocities

        const alphas = new Float32Array(this.particleCount)
        for (let i = 0; i < this.particleCount; i++) {
          alphas[i] = (Math.random() * 8 + 2) / 10
        }
        geometry.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1))
        this.alphas = alphas

        const material = new THREE.ShaderMaterial({
          uniforms: {
            pointTexture: { value: texture },
            size: { value: 15.0 },
          },
          vertexShader: `
            attribute float alpha;
            varying float vAlpha;
            varying vec3 vColor;
            uniform float size;
            
            void main() {
              vAlpha = alpha;
              vColor = color;
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              gl_PointSize = size;
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            uniform sampler2D pointTexture;
            varying float vAlpha;
            varying vec3 vColor;
            
            void main() {
              gl_FragColor = vec4(vColor, vAlpha) * texture2D(pointTexture, gl_PointCoord);
            }
          `,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          vertexColors: true,
        })

        this.particles = new THREE.Points(geometry, material)
        this.scene.add(this.particles)
      }

      animate() {
        requestAnimationFrame(() => this.animate())

        if (this.particles) {
          const positions = this.particles.geometry.attributes.position.array as Float32Array
          const alphas = this.particles.geometry.attributes.alpha.array as Float32Array
          const time = Date.now() * 0.001

          for (let i = 0; i < this.particleCount; i++) {
            positions[i * 3] += this.velocities[i] * 0.016

            if (positions[i * 3] > window.innerWidth / 2 + 100) {
              positions[i * 3] = -window.innerWidth / 2 - 100
              positions[i * 3 + 1] = (Math.random() - 0.5) * 250
            }

            positions[i * 3 + 1] += Math.sin(time + i * 0.1) * 0.5

            const twinkle = Math.floor(Math.random() * 10)
            if (twinkle === 1 && alphas[i] > 0) {
              alphas[i] -= 0.05
            } else if (twinkle === 2 && alphas[i] < 1) {
              alphas[i] += 0.05
            }

            alphas[i] = Math.max(0, Math.min(1, alphas[i]))
          }

          this.particles.geometry.attributes.position.needsUpdate = true
          this.particles.geometry.attributes.alpha.needsUpdate = true
        }

        this.renderer.render(this.scene, this.camera)
      }

      onWindowResize() {
        this.camera.left = -window.innerWidth / 2
        this.camera.right = window.innerWidth / 2
        this.camera.updateProjectionMatrix()

        this.renderer.setSize(window.innerWidth, 250)
      }

      destroy() {
        if (this.renderer) {
          this.renderer.dispose()
        }
        if (this.particles) {
          this.scene.remove(this.particles)
          this.particles.geometry.dispose()
          ;(this.particles.material as THREE.Material).dispose()
        }
      }
    }

    // ParticleScanner
    class ParticleScanner {
      canvas: HTMLCanvasElement
      ctx: CanvasRenderingContext2D
      animationId: number | null
      w: number
      h: number
      particles: any[]
      count: number
      maxParticles: number
      intensity: number
      lightBarX: number
      lightBarWidth: number
      fadeZone: number
      scanTargetIntensity: number
      scanTargetParticles: number
      scanTargetFadeZone: number
      scanningActive: boolean
      baseIntensity: number
      baseMaxParticles: number
      baseFadeZone: number
      currentIntensity: number
      currentMaxParticles: number
      currentFadeZone: number
      transitionSpeed: number
      gradientCanvas: HTMLCanvasElement
      gradientCtx: CanvasRenderingContext2D
      currentGlowIntensity: number

      constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas
        this.ctx = canvas.getContext("2d")!
        this.animationId = null

        this.w = window.innerWidth
        this.h = 300
        this.particles = []
        this.count = 0
        this.maxParticles = 800
        this.intensity = 0.8
        this.lightBarX = this.w / 2
        this.lightBarWidth = 3
        this.fadeZone = 60

        this.scanTargetIntensity = 1.8
        this.scanTargetParticles = 2500
        this.scanTargetFadeZone = 35

        this.scanningActive = false

        this.baseIntensity = this.intensity
        this.baseMaxParticles = this.maxParticles
        this.baseFadeZone = this.fadeZone

        this.currentIntensity = this.intensity
        this.currentMaxParticles = this.maxParticles
        this.currentFadeZone = this.fadeZone
        this.transitionSpeed = 0.05

        this.gradientCanvas = document.createElement("canvas")
        this.gradientCtx = this.gradientCanvas.getContext("2d")!
        this.currentGlowIntensity = 1

        this.setupCanvas()
        this.createGradientCache()
        this.initParticles()
        this.animate()

        window.addEventListener("resize", () => this.onResize())
      }

      setupCanvas() {
        this.canvas.width = this.w
        this.canvas.height = this.h
        this.canvas.style.width = this.w + "px"
        this.canvas.style.height = this.h + "px"
        this.ctx.clearRect(0, 0, this.w, this.h)
      }

      onResize() {
        this.w = window.innerWidth
        this.lightBarX = this.w / 2
        this.setupCanvas()
      }

      createGradientCache() {
        this.gradientCanvas.width = 16
        this.gradientCanvas.height = 16
        const half = this.gradientCanvas.width / 2
        const gradient = this.gradientCtx.createRadialGradient(half, half, 0, half, half, half)
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)")
        gradient.addColorStop(0.3, "rgba(173, 216, 230, 0.8)")
        gradient.addColorStop(0.7, "rgba(135, 206, 250, 0.4)")
        gradient.addColorStop(1, "transparent")

        this.gradientCtx.fillStyle = gradient
        this.gradientCtx.beginPath()
        this.gradientCtx.arc(half, half, half, 0, Math.PI * 2)
        this.gradientCtx.fill()
      }

      random(min: number, max: number) {
        if (arguments.length < 2) {
          max = min
          min = 0
        }
        return Math.floor(Math.random() * (max - min + 1)) + min
      }

      randomFloat(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      createParticle() {
        const intensityRatio = this.intensity / this.baseIntensity
        const speedMultiplier = 1 + (intensityRatio - 1) * 1.2
        const sizeMultiplier = 1 + (intensityRatio - 1) * 0.7

        return {
          x: this.lightBarX + this.randomFloat(-this.lightBarWidth / 2, this.lightBarWidth / 2),
          y: this.randomFloat(0, this.h),
          vx: this.randomFloat(0.2, 1.0) * speedMultiplier,
          vy: this.randomFloat(-0.15, 0.15) * speedMultiplier,
          radius: this.randomFloat(0.4, 1) * sizeMultiplier,
          alpha: this.randomFloat(0.6, 1),
          decay: this.randomFloat(0.005, 0.025) * (2 - intensityRatio * 0.5),
          originalAlpha: 0,
          life: 1.0,
          time: 0,
          startX: 0,
          twinkleSpeed: this.randomFloat(0.02, 0.08) * speedMultiplier,
          twinkleAmount: this.randomFloat(0.1, 0.25),
        }
      }

      initParticles() {
        for (let i = 0; i < this.maxParticles; i++) {
          const particle = this.createParticle()
          particle.originalAlpha = particle.alpha
          particle.startX = particle.x
          this.count++
          this.particles[this.count] = particle
        }
      }

      updateParticle(particle: any) {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.time++

        particle.alpha =
          particle.originalAlpha * particle.life +
          Math.sin(particle.time * particle.twinkleSpeed) * particle.twinkleAmount

        particle.life -= particle.decay

        if (particle.x > this.w + 10 || particle.life <= 0) {
          this.resetParticle(particle)
        }
      }

      resetParticle(particle: any) {
        particle.x = this.lightBarX + this.randomFloat(-this.lightBarWidth / 2, this.lightBarWidth / 2)
        particle.y = this.randomFloat(0, this.h)
        particle.vx = this.randomFloat(0.2, 1.0)
        particle.vy = this.randomFloat(-0.15, 0.15)
        particle.alpha = this.randomFloat(0.6, 1)
        particle.originalAlpha = particle.alpha
        particle.life = 1.0
        particle.time = 0
        particle.startX = particle.x
      }

      drawParticle(particle: any) {
        if (particle.life <= 0) return

        let fadeAlpha = 1

        if (particle.y < this.fadeZone) {
          fadeAlpha = particle.y / this.fadeZone
        } else if (particle.y > this.h - this.fadeZone) {
          fadeAlpha = (this.h - particle.y) / this.fadeZone
        }

        fadeAlpha = Math.max(0, Math.min(1, fadeAlpha))

        this.ctx.globalAlpha = particle.alpha * fadeAlpha
        this.ctx.drawImage(
          this.gradientCanvas,
          particle.x - particle.radius,
          particle.y - particle.radius,
          particle.radius * 2,
          particle.radius * 2,
        )
      }

      drawLightBar() {
        const cardHeight = 250
        const idleHeight = cardHeight * 0.8
        const currentHeight = this.scanningActive ? cardHeight : idleHeight
        const drawY = (this.h - currentHeight) / 2
        const currentFadeZone = this.scanningActive ? 5 : this.fadeZone

        const verticalGradient = this.ctx.createLinearGradient(0, drawY, 0, drawY + currentHeight)
        verticalGradient.addColorStop(0, "rgba(255, 255, 255, 0)")
        verticalGradient.addColorStop(Math.min(0.5, currentFadeZone / currentHeight), "rgba(255, 255, 255, 1)")
        verticalGradient.addColorStop(Math.max(0.5, 1 - currentFadeZone / currentHeight), "rgba(255, 255, 255, 1)")
        verticalGradient.addColorStop(1, "rgba(255, 255, 255, 0)")

        this.ctx.globalCompositeOperation = "lighter"

        const targetGlowIntensity = this.scanningActive ? 3.5 : 1

        if (!this.currentGlowIntensity) this.currentGlowIntensity = 1

        this.currentGlowIntensity += (targetGlowIntensity - this.currentGlowIntensity) * this.transitionSpeed

        const glowIntensity = this.currentGlowIntensity
        const lineWidth = this.lightBarWidth
        const glow1Alpha = this.scanningActive ? 1.0 : 0.8
        const glow2Alpha = this.scanningActive ? 0.8 : 0.6
        const glow3Alpha = this.scanningActive ? 0.6 : 0.4

        const coreGradient = this.ctx.createLinearGradient(
          this.lightBarX - lineWidth / 2,
          0,
          this.lightBarX + lineWidth / 2,
          0,
        )
        coreGradient.addColorStop(0, "rgba(255, 255, 255, 0)")
        coreGradient.addColorStop(0.3, `rgba(255, 255, 255, ${0.9 * glowIntensity})`)
        coreGradient.addColorStop(0.5, `rgba(255, 255, 255, ${1 * glowIntensity})`)
        coreGradient.addColorStop(0.7, `rgba(255, 255, 255, ${0.9 * glowIntensity})`)
        coreGradient.addColorStop(1, "rgba(255, 255, 255, 0)")

        this.ctx.globalAlpha = 1
        this.ctx.fillStyle = coreGradient

        const radius = 15
        this.ctx.beginPath()
        ;(this.ctx as any).roundRect(this.lightBarX - lineWidth / 2, drawY, lineWidth, currentHeight, radius)
        this.ctx.fill()

        const glow1Gradient = this.ctx.createLinearGradient(
          this.lightBarX - lineWidth * 2,
          0,
          this.lightBarX + lineWidth * 2,
          0,
        )
        glow1Gradient.addColorStop(0, "rgba(135, 206, 250, 0)")
        glow1Gradient.addColorStop(0.5, `rgba(173, 216, 230, ${0.8 * glowIntensity})`)
        glow1Gradient.addColorStop(1, "rgba(135, 206, 250, 0)")

        this.ctx.globalAlpha = glow1Alpha
        this.ctx.fillStyle = glow1Gradient

        const glow1Radius = 25
        this.ctx.beginPath()
        ;(this.ctx as any).roundRect(this.lightBarX - lineWidth * 2, drawY, lineWidth * 4, currentHeight, glow1Radius)
        this.ctx.fill()

        const glow2Gradient = this.ctx.createLinearGradient(
          this.lightBarX - lineWidth * 4,
          0,
          this.lightBarX + lineWidth * 4,
          0,
        )
        glow2Gradient.addColorStop(0, "rgba(135, 206, 250, 0)")
        glow2Gradient.addColorStop(0.5, `rgba(135, 206, 250, ${0.4 * glowIntensity})`)
        glow2Gradient.addColorStop(1, "rgba(135, 206, 250, 0)")

        this.ctx.globalAlpha = glow2Alpha
        this.ctx.fillStyle = glow2Gradient

        const glow2Radius = 35
        this.ctx.beginPath()
        ;(this.ctx as any).roundRect(this.lightBarX - lineWidth * 4, drawY, lineWidth * 8, currentHeight, glow2Radius)
        this.ctx.fill()

        if (this.scanningActive) {
          const glow3Gradient = this.ctx.createLinearGradient(
            this.lightBarX - lineWidth * 8,
            0,
            this.lightBarX + lineWidth * 8,
            0,
          )
          glow3Gradient.addColorStop(0, "rgba(135, 206, 250, 0)")
          glow3Gradient.addColorStop(0.5, `rgba(135, 206, 250, 0.2)`)
          glow3Gradient.addColorStop(1, "rgba(135, 206, 250, 0)")

          this.ctx.globalAlpha = glow3Alpha
          this.ctx.fillStyle = glow3Gradient

          const glow3Radius = 45
          this.ctx.beginPath()
          ;(this.ctx as any).roundRect(
            this.lightBarX - lineWidth * 8,
            drawY,
            lineWidth * 16,
            currentHeight,
            glow3Radius,
          )
          this.ctx.fill()
        }

        this.ctx.globalCompositeOperation = "destination-in"
        this.ctx.globalAlpha = 1
        this.ctx.fillStyle = verticalGradient
        this.ctx.fillRect(0, drawY, this.w, currentHeight)
      }

      render() {
        const targetIntensity = this.scanningActive ? this.scanTargetIntensity : this.baseIntensity
        const targetMaxParticles = this.scanningActive ? this.scanTargetParticles : this.baseMaxParticles
        const targetFadeZone = this.scanningActive ? this.scanTargetFadeZone : this.baseFadeZone

        this.currentIntensity += (targetIntensity - this.currentIntensity) * this.transitionSpeed
        this.currentMaxParticles += (targetMaxParticles - this.currentMaxParticles) * this.transitionSpeed
        this.currentFadeZone += (targetFadeZone - this.currentFadeZone) * this.transitionSpeed

        this.intensity = this.currentIntensity
        this.maxParticles = Math.floor(this.currentMaxParticles)
        this.fadeZone = this.currentFadeZone

        this.ctx.globalCompositeOperation = "source-over"
        this.ctx.clearRect(0, 0, this.w, this.h)

        this.drawLightBar()

        this.ctx.globalCompositeOperation = "lighter"
        for (let i = 1; i <= this.count; i++) {
          if (this.particles[i]) {
            this.updateParticle(this.particles[i])
            this.drawParticle(this.particles[i])
          }
        }

        const currentIntensity = this.intensity
        const currentMaxParticles = this.maxParticles

        if (Math.random() < currentIntensity && this.count < currentMaxParticles) {
          const particle = this.createParticle()
          particle.originalAlpha = particle.alpha
          particle.startX = particle.x
          this.count++
          this.particles[this.count] = particle
        }

        const intensityRatio = this.intensity / this.baseIntensity

        if (intensityRatio > 1.1 && Math.random() < (intensityRatio - 1.0) * 1.2) {
          const particle = this.createParticle()
          particle.originalAlpha = particle.alpha
          particle.startX = particle.x
          this.count++
          this.particles[this.count] = particle
        }

        if (intensityRatio > 1.3 && Math.random() < (intensityRatio - 1.3) * 1.4) {
          const particle = this.createParticle()
          particle.originalAlpha = particle.alpha
          particle.startX = particle.x
          this.count++
          this.particles[this.count] = particle
        }

        if (intensityRatio > 1.5 && Math.random() < (intensityRatio - 1.5) * 1.8) {
          const particle = this.createParticle()
          particle.originalAlpha = particle.alpha
          particle.startX = particle.x
          this.count++
          this.particles[this.count] = particle
        }

        if (intensityRatio > 2.0 && Math.random() < (intensityRatio - 2.0) * 2.0) {
          const particle = this.createParticle()
          particle.originalAlpha = particle.alpha
          particle.startX = particle.x
          this.count++
          this.particles[this.count] = particle
        }

        if (this.count > currentMaxParticles + 200) {
          const excessCount = Math.min(15, this.count - currentMaxParticles)
          for (let i = 0; i < excessCount; i++) {
            delete this.particles[this.count - i]
          }
          this.count -= excessCount
        }
      }

      animate() {
        this.render()
        this.animationId = requestAnimationFrame(() => this.animate())
      }

      setScanningActive(active: boolean) {
        this.scanningActive = active
      }

      destroy() {
        if (this.animationId) {
          cancelAnimationFrame(this.animationId)
        }
        this.particles = []
        this.count = 0
      }
    }

    // Initialize all systems
    const cardStream = new CardStreamController(cardStreamRef.current!, cardLineRef.current!)
    const particleSystem = new ParticleSystem(particleCanvasRef.current!)
    const particleScanner = new ParticleScanner(scannerCanvasRef.current!)
    ;(window as any).setScannerScanning = (active: boolean) => {
      if (particleScanner) {
        particleScanner.setScanningActive(active)
      }
    }

    // Cleanup
    return () => {
      particleSystem.destroy()
      particleScanner.destroy()
    }
  }, [])

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

        .hero-banner {
          position: relative;
          width: 100vw;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #000000;
          overflow: hidden;
        }

        .hero-content {
          position: relative;
          z-index: 20;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px 40px;
          text-align: center;
        }

        .visa-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 8px 16px;
          border-radius: 50px;
          margin-bottom: 24px;
        }

        .visa-badge span {
          color: rgba(255, 255, 255, 0.8);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .visa-logo {
          font-family: 'Arial', sans-serif;
          font-weight: bold;
          font-style: italic;
          font-size: 18px;
          color: #1a1f71;
          background: white;
          padding: 2px 8px;
          border-radius: 4px;
        }

        .hero-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(32px, 6vw, 64px);
          font-weight: 700;
          color: white;
          margin: 0 0 16px;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .hero-title .highlight {
          background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-family: 'Inter', sans-serif;
          font-size: clamp(16px, 2vw, 20px);
          font-weight: 400;
          color: rgba(255, 255, 255, 0.7);
          max-width: 600px;
          margin: 0 auto 32px;
          line-height: 1.6;
        }

        .hero-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          color: white;
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(59, 130, 246, 0.4);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 30px rgba(59, 130, 246, 0.6);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          color: white;
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          font-weight: 500;
          padding: 14px 28px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .card-scanner-section {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 350px;
        }

        .card-stream {
          position: absolute;
          width: 100vw;
          height: 180px;
          display: flex;
          align-items: center;
          overflow: visible;
        }

        .card-line {
          display: flex;
          align-items: center;
          gap: 60px;
          white-space: nowrap;
          cursor: grab;
          user-select: none;
          will-change: transform;
        }

        .card-line:active {
          cursor: grabbing;
        }

        .card-line.dragging {
          cursor: grabbing;
        }

        .card-wrapper {
          position: relative;
          width: 400px;
          height: 250px;
          flex-shrink: 0;
        }

        .card {
          position: absolute;
          top: 0;
          left: 0;
          width: 400px;
          height: 250px;
          border-radius: 15px;
          overflow: hidden;
        }

        .card-normal {
          background: transparent;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0;
          color: white;
          z-index: 2;
          position: relative;
          overflow: hidden;
          clip-path: inset(0 0 0 var(--clip-right, 0%));
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 15px;
          transition: all 0.3s ease;
          filter: brightness(1.1) contrast(1.1);
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.1);
        }

        .card-image:hover {
          filter: brightness(1.2) contrast(1.2);
        }

        .card-ascii {
          background: transparent;
          z-index: 1;
          position: absolute;
          top: 0;
          left: 0;
          width: 400px;
          height: 250px;
          border-radius: 15px;
          overflow: hidden;
          clip-path: inset(0 calc(100% - var(--clip-left, 0%)) 0 0);
        }

        .ascii-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          color: rgba(220, 210, 255, 0.6);
          font-family: 'Courier New', monospace;
          font-size: 11px;
          line-height: 13px;
          overflow: hidden;
          white-space: pre;
          animation: glitch 0.1s infinite linear alternate-reverse;
          margin: 0;
          padding: 0;
          text-align: left;
          vertical-align: top;
          box-sizing: border-box;
          -webkit-mask-image: linear-gradient(
            to right,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.8) 30%,
            rgba(0, 0, 0, 0.6) 50%,
            rgba(0, 0, 0, 0.4) 80%,
            rgba(0, 0, 0, 0.2) 100%
          );
          mask-image: linear-gradient(
            to right,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.8) 30%,
            rgba(0, 0, 0, 0.6) 50%,
            rgba(0, 0, 0, 0.4) 80%,
            rgba(0, 0, 0, 0.2) 100%
          );
        }

        @keyframes glitch {
          0% { opacity: 1; }
          15% { opacity: 0.9; }
          16% { opacity: 1; }
          49% { opacity: 0.8; }
          50% { opacity: 1; }
          99% { opacity: 0.9; }
          100% { opacity: 1; }
        }

        .scan-effect {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, 
            transparent, 
            rgba(135, 206, 250, 0.1) 40%, 
            rgba(135, 206, 250, 0.7) 50%, 
            rgba(135, 206, 250, 0.1) 60%, 
            transparent
          );
          animation: scanEffect 0.5s ease-in-out;
          pointer-events: none;
          z-index: 5;
        }

        @keyframes scanEffect {
          0% {
            transform: translateX(-110%) skewX(-30deg);
            opacity: 0;
          }
          40% {
            transform: translateX(-30%) skewX(-30deg);
            opacity: 1;
          }
          60% {
            transform: translateX(30%) skewX(-30deg);
            opacity: 1;
          }
          100% {
            transform: translateX(110%) skewX(-30deg);
            opacity: 0;
          }
        }

        #particleCanvas {
          position: absolute;
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          width: 100vw;
          height: 250px;
          z-index: 0;
          pointer-events: none;
        }

        #scannerCanvas {
          position: absolute;
          top: 50%;
          left: -3px;
          transform: translateY(-50%);
          width: 100vw;
          height: 300px;
          z-index: 15;
          pointer-events: none;
        }

        .features-bar {
          position: relative;
          z-index: 20;
          display: flex;
          justify-content: center;
          gap: 48px;
          padding: 40px 20px;
          flex-wrap: wrap;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255, 255, 255, 0.8);
        }

        .feature-icon {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .feature-icon svg {
          width: 20px;
          height: 20px;
          color: #60a5fa;
        }

        .feature-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 500;
        }
      `}</style>

      <div className="hero-banner" ref={containerRef}>
        {/* Hero Content */}
        <div className="hero-content">
          <div className="visa-badge">
            <span>Powered by</span>
            <span className="visa-logo">VISA</span>
          </div>

          <h1 className="hero-title">
            Anywhere Anytime
            <br />
            <span className="highlight">Money Movers</span>
          </h1>

          <p className="hero-subtitle">
            Secure transfers, real exchange rates, and global payment accounts—all in one place.
          </p>

          <div className="hero-cta">
            <button className="btn-primary">
              Get Started
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>

        {/* Card Scanner Section */}
        <div className="card-scanner-section">
          <canvas ref={particleCanvasRef} id="particleCanvas" />
          <canvas ref={scannerCanvasRef} id="scannerCanvas" />

          <div className="card-stream" ref={cardStreamRef}>
            <div className="card-line" ref={cardLineRef}></div>
          </div>
        </div>

        {/* Features Bar */}
        <div className="features-bar">
          <div className="feature-item">
            <div className="feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="feature-text">Bank-level Security</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <span className="feature-text">180+ Countries</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <span className="feature-text">Real Exchange Rates</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <span className="feature-text">Instant Transfers</span>
          </div>
        </div>
      </div>
    </>
  )
}
