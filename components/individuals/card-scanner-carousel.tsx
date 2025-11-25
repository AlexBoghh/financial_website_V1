"use client";

import { useEffect, useRef } from "react";

export function CardScannerCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scannerCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardStreamRef = useRef<HTMLDivElement>(null);
  const cardLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardLineRef.current || !scannerCanvasRef.current || !containerRef.current) return;

    // CardStreamController
    class CardStreamController {
      container: HTMLElement;
      cardLine: HTMLElement;
      position: number;
      velocity: number;
      direction: number;
      isAnimating: boolean;
      isDragging: boolean;
      lastTime: number;
      lastMouseX: number;
      mouseVelocity: number;
      friction: number;
      minVelocity: number;
      containerWidth: number;
      cardLineWidth: number;
      cachedWrappers: HTMLElement[];
      cachedAsciiContents: HTMLElement[];
      animationFrameId: number | null;

      constructor(container: HTMLElement, cardLine: HTMLElement) {
        this.container = container;
        this.cardLine = cardLine;
        this.position = 0;
        this.velocity = 120;
        this.direction = -1;
        this.isAnimating = true;
        this.isDragging = false;
        this.lastTime = 0;
        this.lastMouseX = 0;
        this.mouseVelocity = 0;
        this.friction = 0.95;
        this.minVelocity = 30;
        this.containerWidth = 0;
        this.cardLineWidth = 0;
        this.cachedWrappers = [];
        this.cachedAsciiContents = [];
        this.animationFrameId = null;

        this.init();
      }

      init() {
        this.populateCardLine();
        this.calculateDimensions();
        this.setupEventListeners();
        this.updateCardPosition();
        this.animate();
        this.startPeriodicUpdates();
      }

      calculateDimensions() {
        this.containerWidth = this.container.offsetWidth;
        const cardWidth = 320;
        const cardGap = 60;
        const cardCount = this.cardLine.children.length;
        this.cardLineWidth = (cardWidth + cardGap) * cardCount;
      }

      setupEventListeners() {
        this.cardLine.addEventListener("mousedown", (e) => this.startDrag(e));
        document.addEventListener("mousemove", (e) => this.onDrag(e));
        document.addEventListener("mouseup", () => this.endDrag());

        this.cardLine.addEventListener("touchstart", (e) => this.startDrag(e.touches[0]), { passive: false });
        document.addEventListener("touchmove", (e) => this.onDrag(e.touches[0]), { passive: false });
        document.addEventListener("touchend", () => this.endDrag());

        this.cardLine.addEventListener("selectstart", (e) => e.preventDefault());
        this.cardLine.addEventListener("dragstart", (e) => e.preventDefault());

        window.addEventListener("resize", () => this.calculateDimensions());
      }

      startDrag(e: MouseEvent | Touch) {
        if (e instanceof MouseEvent) e.preventDefault();
        this.isDragging = true;
        this.isAnimating = false;
        this.lastMouseX = e.clientX;
        this.mouseVelocity = 0;

        const transform = window.getComputedStyle(this.cardLine).transform;
        if (transform !== "none") {
          const matrix = new DOMMatrix(transform);
          this.position = matrix.m41;
        }

        this.cardLine.style.animation = "none";
        this.cardLine.classList.add("dragging");
        document.body.style.userSelect = "none";
        document.body.style.cursor = "grabbing";
      }

      onDrag(e: MouseEvent | Touch) {
        if (!this.isDragging) return;
        if (e instanceof MouseEvent) e.preventDefault();

        const deltaX = e.clientX - this.lastMouseX;
        this.position += deltaX;
        this.mouseVelocity = deltaX * 60;
        this.lastMouseX = e.clientX;

        this.cardLine.style.transform = `translateX(${this.position}px)`;
        this.updateCardClipping();
      }

      endDrag() {
        if (!this.isDragging) return;

        this.isDragging = false;
        this.cardLine.classList.remove("dragging");

        if (Math.abs(this.mouseVelocity) > this.minVelocity) {
          this.velocity = Math.abs(this.mouseVelocity);
          this.direction = this.mouseVelocity > 0 ? 1 : -1;
        } else {
          this.velocity = 120;
        }

        this.isAnimating = true;

        document.body.style.userSelect = "";
        document.body.style.cursor = "";
      }

      animate() {
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;

        if (this.isAnimating && !this.isDragging) {
          if (this.velocity > this.minVelocity) {
            this.velocity *= this.friction;
          } else {
            this.velocity = Math.max(this.minVelocity, this.velocity);
          }

          this.position += this.velocity * this.direction * deltaTime;
          this.updateCardPosition();
        }

        // Update clipping in the same animation frame
        this.updateCardClipping();

        this.animationFrameId = requestAnimationFrame(() => this.animate());
      }

      updateCardPosition() {
        const containerWidth = this.containerWidth;
        const cardLineWidth = this.cardLineWidth;

        if (this.position < -cardLineWidth) {
          this.position = containerWidth;
        } else if (this.position > containerWidth) {
          this.position = -cardLineWidth;
        }

        this.cardLine.style.transform = `translateX(${this.position}px)`;
        this.updateCardClipping();
      }

      generateCode(width: number, height: number): string {
        const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
        const pick = (arr: string[]) => arr[randInt(0, arr.length - 1)];

        const header = [
          "// Secure Transfer Protocol v2.4",
          "/* Global Payment Network - Encrypted */",
          "const TRANSFER_STATUS = 'secured';",
          "const ENCRYPTION = 'AES-256';",
          "const NETWORK = 'worldwide';",
          "const USI_VERIFIED = true;",
        ];

        const helpers = [
          "function encryptTransaction(data) { return crypto.encrypt(data); }",
          "function validateTransfer(amount) { return usi.verify(amount); }",
          "const securePayment = () => console.log('Transfer Complete');",
          "function processGlobal(currency) { return fx.convert(currency); }",
        ];

        const transferBlock = (idx: number) => [
          `class SecureTransfer${idx} {`,
          "  constructor(sender, receiver, amount) {",
          "    this.sender = sender; this.receiver = receiver;",
          "    this.amount = amount; this.status = 'pending';",
          "  }",
          "  execute() { this.status = usi.process(this.amount); }",
          "}",
        ];

        const securityBlock = [
          "const security = {",
          "  protocol: 'TLS 1.3',",
          "  verification: 'multi-factor',",
          "  network: 'USI Global Network',",
          "  encryption: 'end-to-end',",
          "};",
          "",
          "function verifyIdentity(user) {",
          "  return `Verified: ${user.id}`;",
          "  // Real-time fraud protection",
          "}",
        ];

        const paymentBlock = [
          "function initiateTransfer() {",
          "  // Instant global money transfers",
          "  const transaction = usi.create();",
          "  return transaction;",
          "}",
        ];

        const misc = [
          "const rates = { USD: 1.00, EUR: 0.92, GBP: 0.79, JPY: 149.50 };",
          "const speed = { domestic: 'instant', international: '1-2 days' };",
          "const transfer = new SecureTransfer('wallet', 'recipient', 1000);",
          "const verified = true; // USI verified merchant",
          "usi.on('complete', () => console.log('Funds delivered'));",
          "// Anywhere Anytime - Money Movers",
        ];

        const library: string[] = [];
        header.forEach((l) => library.push(l));
        helpers.forEach((l) => library.push(l));
        for (let b = 0; b < 3; b++) transferBlock(b).forEach((l) => library.push(l));
        securityBlock.forEach((l) => library.push(l));
        paymentBlock.forEach((l) => library.push(l));
        misc.forEach((l) => library.push(l));

        for (let i = 0; i < 40; i++) {
          const n1 = randInt(1, 9);
          const n2 = randInt(10, 99);
          library.push(`const txn${i} = usi.transfer(${n1} * ${n2});`);
        }
        for (let i = 0; i < 20; i++) {
          library.push(`if (security.level > ${1 + (i % 3)}) { usi.verify += 1; }`);
        }

        let flow = library.join(" ");
        flow = flow.replace(/\s+/g, " ").trim();
        const totalChars = width * height;
        while (flow.length < totalChars + width) {
          const extra = pick(library).replace(/\s+/g, " ").trim();
          flow += " " + extra;
        }

        let out = "";
        let offset = 0;
        for (let row = 0; row < height; row++) {
          let line = flow.slice(offset, offset + width);
          if (line.length < width) line = line + " ".repeat(width - line.length);
          out += line + (row < height - 1 ? "\n" : "");
          offset += width;
        }
        return out;
      }

      calculateCodeDimensions(cardWidth: number, cardHeight: number) {
        const fontSize = 11;
        const lineHeight = 13;
        const charWidth = 6;
        const width = Math.floor(cardWidth / charWidth);
        const height = Math.floor(cardHeight / lineHeight);
        return { width, height, fontSize, lineHeight };
      }

      createCardWrapper(index: number): HTMLDivElement {
        const wrapper = document.createElement("div");
        wrapper.className = "card-wrapper";

        const normalCard = document.createElement("div");
        normalCard.className = "card card-normal";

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
        ];

        const name = names[index % names.length];
        const cardNum = `**** **** **** ${String(1000 + ((index * 1234) % 9000)).slice(0, 4)}`;
        const expiry = `${String((index % 12) + 1).padStart(2, "0")}/${27 + (index % 4)}`;

        // Create card with canvas - USI Money branded colors
        const canvas = document.createElement("canvas");
        canvas.width = 320;
        canvas.height = 200;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          // Background gradient with USI Money brand colors
          const gradient = ctx.createLinearGradient(0, 0, 320, 200);
          if (index % 4 === 0) {
            // Deep magenta/pink
            gradient.addColorStop(0, "#AE0059");
            gradient.addColorStop(0.5, "#8B0046");
            gradient.addColorStop(1, "#5C002F");
          } else if (index % 4 === 1) {
            // Orange to magenta
            gradient.addColorStop(0, "#FB9D0C");
            gradient.addColorStop(0.5, "#E85C00");
            gradient.addColorStop(1, "#AE0059");
          } else if (index % 4 === 2) {
            // Dark slate with pink accent
            gradient.addColorStop(0, "#1a1a2e");
            gradient.addColorStop(0.5, "#3d1a3d");
            gradient.addColorStop(1, "#AE0059");
          } else {
            // Gold/orange
            gradient.addColorStop(0, "#FB9D0C");
            gradient.addColorStop(0.5, "#F5A623");
            gradient.addColorStop(1, "#E68A00");
          }
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.roundRect(0, 0, 320, 200, 12);
          ctx.fill();

          // Subtle pattern overlay
          ctx.globalAlpha = 0.05;
          for (let i = 0; i < 15; i++) {
            ctx.beginPath();
            ctx.arc(Math.random() * 320, Math.random() * 200, Math.random() * 80 + 40, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
          }
          ctx.globalAlpha = 1;

          // Chip
          const chipGradient = ctx.createLinearGradient(24, 64, 64, 104);
          chipGradient.addColorStop(0, "#ffd700");
          chipGradient.addColorStop(0.5, "#ffec8b");
          chipGradient.addColorStop(1, "#daa520");
          ctx.fillStyle = chipGradient;
          ctx.beginPath();
          ctx.roundRect(24, 68, 40, 32, 4);
          ctx.fill();

          // Chip lines
          ctx.strokeStyle = "#b8860b";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(44, 68);
          ctx.lineTo(44, 100);
          ctx.moveTo(24, 84);
          ctx.lineTo(64, 84);
          ctx.stroke();

          // Contactless symbol
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = 0.7;
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(80, 84, 6 + i * 5, -Math.PI / 4, Math.PI / 4);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;

          // Card number
          ctx.font = "600 18px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillStyle = "#ffffff";
          ctx.fillText(cardNum, 24, 132);

          // Expiry label and date
          ctx.font = "400 8px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillStyle = "rgba(255,255,255,0.6)";
          ctx.fillText("VALID THRU", 24, 152);
          ctx.font = "500 11px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillStyle = "#ffffff";
          ctx.fillText(expiry, 24, 166);

          // Cardholder name
          ctx.font = "500 11px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillStyle = "#ffffff";
          ctx.fillText(name, 24, 186);

          // USI Money logo
          ctx.font = "bold 20px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "right";
          ctx.fillText("USI Money", 300, 36);
          ctx.textAlign = "left";

          // Holographic stripe effect
          const holoGradient = ctx.createLinearGradient(224, 144, 304, 184);
          holoGradient.addColorStop(0, "rgba(255,255,255,0.1)");
          holoGradient.addColorStop(0.5, "rgba(255,255,255,0.2)");
          holoGradient.addColorStop(1, "rgba(255,255,255,0.1)");
          ctx.fillStyle = holoGradient;
          ctx.beginPath();
          ctx.roundRect(224, 148, 80, 40, 4);
          ctx.fill();

          // Card type text
          ctx.font = "500 8px 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillStyle = "rgba(255,255,255,0.8)";
          ctx.textAlign = "right";
          ctx.fillText(index % 2 === 0 ? "DEBIT" : "PLATINUM", 300, 186);
          ctx.textAlign = "left";
        }

        const cardImage = document.createElement("img");
        cardImage.className = "card-image";
        cardImage.src = canvas.toDataURL();
        cardImage.alt = "USI Money Card";

        normalCard.appendChild(cardImage);

        const asciiCard = document.createElement("div");
        asciiCard.className = "card card-ascii";

        const asciiContent = document.createElement("div");
        asciiContent.className = "ascii-content";

        const { width, height, fontSize, lineHeight } = this.calculateCodeDimensions(320, 200);
        asciiContent.style.fontSize = fontSize + "px";
        asciiContent.style.lineHeight = lineHeight + "px";
        asciiContent.textContent = this.generateCode(width, height);

        asciiCard.appendChild(asciiContent);
        wrapper.appendChild(normalCard);
        wrapper.appendChild(asciiCard);

        return wrapper;
      }

      updateCardClipping() {
        const scannerX = window.innerWidth / 2;
        const scannerWidth = 8;
        const scannerLeft = scannerX - scannerWidth / 2;
        const scannerRight = scannerX + scannerWidth / 2;
        let anyScanningActive = false;

        // Use cached wrappers instead of querySelectorAll
        for (let i = 0; i < this.cachedWrappers.length; i++) {
          const wrapper = this.cachedWrappers[i];
          const rect = wrapper.getBoundingClientRect();
          const cardLeft = rect.left;
          const cardRight = rect.right;
          const cardWidth = rect.width;

          const normalCard = wrapper.firstElementChild as HTMLElement;
          const asciiCard = wrapper.lastElementChild as HTMLElement;

          if (cardLeft < scannerRight && cardRight > scannerLeft) {
            anyScanningActive = true;
            const scannerIntersectLeft = Math.max(scannerLeft - cardLeft, 0);
            const scannerIntersectRight = Math.min(scannerRight - cardLeft, cardWidth);

            const normalClipRight = (scannerIntersectLeft / cardWidth) * 100;
            const asciiClipLeft = (scannerIntersectRight / cardWidth) * 100;

            normalCard.style.setProperty("--clip-right", `${normalClipRight}%`);
            asciiCard.style.setProperty("--clip-left", `${asciiClipLeft}%`);

            if (!wrapper.hasAttribute("data-scanned") && scannerIntersectLeft > 0) {
              wrapper.setAttribute("data-scanned", "true");
              const scanEffect = document.createElement("div");
              scanEffect.className = "scan-effect";
              wrapper.appendChild(scanEffect);
              setTimeout(() => {
                if (scanEffect.parentNode) {
                  scanEffect.parentNode.removeChild(scanEffect);
                }
              }, 600);
            }
          } else {
            if (cardRight < scannerLeft) {
              normalCard.style.setProperty("--clip-right", "100%");
              asciiCard.style.setProperty("--clip-left", "100%");
            } else if (cardLeft > scannerRight) {
              normalCard.style.setProperty("--clip-right", "0%");
              asciiCard.style.setProperty("--clip-left", "0%");
            }
            wrapper.removeAttribute("data-scanned");
          }
        }

        if ((window as any).setCardScannerScanning) {
          (window as any).setCardScannerScanning(anyScanningActive);
        }
      }

      updateAsciiContent() {
        // Use cached ASCII contents instead of querySelectorAll
        for (let i = 0; i < this.cachedAsciiContents.length; i++) {
          if (Math.random() < 0.1) { // Reduced frequency
            const { width, height } = this.calculateCodeDimensions(320, 200);
            this.cachedAsciiContents[i].textContent = this.generateCode(width, height);
          }
        }
      }

      populateCardLine() {
        this.cardLine.innerHTML = "";
        this.cachedWrappers = [];
        this.cachedAsciiContents = [];
        const cardsCount = 20; // Reduced from 30 for better performance
        for (let i = 0; i < cardsCount; i++) {
          const cardWrapper = this.createCardWrapper(i);
          this.cardLine.appendChild(cardWrapper);
          this.cachedWrappers.push(cardWrapper);
          const asciiContent = cardWrapper.querySelector(".ascii-content") as HTMLElement;
          if (asciiContent) this.cachedAsciiContents.push(asciiContent);
        }
      }

      startPeriodicUpdates() {
        // Increased interval from 200ms to 800ms for better performance
        setInterval(() => {
          this.updateAsciiContent();
        }, 800);
      }

      destroy() {
        if (this.animationFrameId) {
          cancelAnimationFrame(this.animationFrameId);
        }
      }
    }

    // ParticleScanner
    class ParticleScanner {
      canvas: HTMLCanvasElement;
      ctx: CanvasRenderingContext2D;
      animationId: number | null;
      w: number;
      h: number;
      particles: any[];
      count: number;
      maxParticles: number;
      intensity: number;
      lightBarX: number;
      lightBarWidth: number;
      fadeZone: number;
      scanTargetIntensity: number;
      scanTargetParticles: number;
      scanTargetFadeZone: number;
      scanningActive: boolean;
      baseIntensity: number;
      baseMaxParticles: number;
      baseFadeZone: number;
      currentIntensity: number;
      currentMaxParticles: number;
      currentFadeZone: number;
      transitionSpeed: number;
      gradientCanvas: HTMLCanvasElement;
      gradientCtx: CanvasRenderingContext2D;
      currentGlowIntensity: number;

      constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d")!;
        this.animationId = null;

        this.w = window.innerWidth;
        this.h = 250;
        this.particles = [];
        this.count = 0;
        this.maxParticles = 150;
        this.intensity = 0.5;
        this.lightBarX = this.w / 2;
        this.lightBarWidth = 3;
        this.fadeZone = 60;

        this.scanTargetIntensity = 1.2;
        this.scanTargetParticles = 400;
        this.scanTargetFadeZone = 35;

        this.scanningActive = false;

        this.baseIntensity = this.intensity;
        this.baseMaxParticles = this.maxParticles;
        this.baseFadeZone = this.fadeZone;

        this.currentIntensity = this.intensity;
        this.currentMaxParticles = this.maxParticles;
        this.currentFadeZone = this.fadeZone;
        this.transitionSpeed = 0.05;

        this.gradientCanvas = document.createElement("canvas");
        this.gradientCtx = this.gradientCanvas.getContext("2d")!;
        this.currentGlowIntensity = 1;

        this.setupCanvas();
        this.createGradientCache();
        this.initParticles();
        this.animate();

        window.addEventListener("resize", () => this.onResize());
      }

      setupCanvas() {
        this.canvas.width = this.w;
        this.canvas.height = this.h;
        this.canvas.style.width = this.w + "px";
        this.canvas.style.height = this.h + "px";
        this.ctx.clearRect(0, 0, this.w, this.h);
      }

      onResize() {
        this.w = window.innerWidth;
        this.lightBarX = this.w / 2;
        this.setupCanvas();
      }

      createGradientCache() {
        this.gradientCanvas.width = 16;
        this.gradientCanvas.height = 16;
        const half = this.gradientCanvas.width / 2;
        const gradient = this.gradientCtx.createRadialGradient(half, half, 0, half, half, half);
        // USI Money magenta/pink colors
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.3, "rgba(255, 150, 200, 0.8)");
        gradient.addColorStop(0.7, "rgba(174, 0, 89, 0.4)");
        gradient.addColorStop(1, "transparent");

        this.gradientCtx.fillStyle = gradient;
        this.gradientCtx.beginPath();
        this.gradientCtx.arc(half, half, half, 0, Math.PI * 2);
        this.gradientCtx.fill();
      }

      random(min: number, max: number) {
        if (arguments.length < 2) {
          max = min;
          min = 0;
        }
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      randomFloat(min: number, max: number) {
        return Math.random() * (max - min) + min;
      }

      createParticle() {
        const intensityRatio = this.intensity / this.baseIntensity;
        const speedMultiplier = 1 + (intensityRatio - 1) * 1.2;
        const sizeMultiplier = 1 + (intensityRatio - 1) * 0.7;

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
        };
      }

      initParticles() {
        for (let i = 0; i < this.maxParticles; i++) {
          const particle = this.createParticle();
          particle.originalAlpha = particle.alpha;
          particle.startX = particle.x;
          this.count++;
          this.particles[this.count] = particle;
        }
      }

      updateParticle(particle: any) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.time++;

        particle.alpha =
          particle.originalAlpha * particle.life +
          Math.sin(particle.time * particle.twinkleSpeed) * particle.twinkleAmount;

        particle.life -= particle.decay;

        if (particle.x > this.w + 10 || particle.life <= 0) {
          this.resetParticle(particle);
        }
      }

      resetParticle(particle: any) {
        particle.x = this.lightBarX + this.randomFloat(-this.lightBarWidth / 2, this.lightBarWidth / 2);
        particle.y = this.randomFloat(0, this.h);
        particle.vx = this.randomFloat(0.2, 1.0);
        particle.vy = this.randomFloat(-0.15, 0.15);
        particle.alpha = this.randomFloat(0.6, 1);
        particle.originalAlpha = particle.alpha;
        particle.life = 1.0;
        particle.time = 0;
        particle.startX = particle.x;
      }

      drawParticle(particle: any) {
        if (particle.life <= 0) return;

        let fadeAlpha = 1;

        if (particle.y < this.fadeZone) {
          fadeAlpha = particle.y / this.fadeZone;
        } else if (particle.y > this.h - this.fadeZone) {
          fadeAlpha = (this.h - particle.y) / this.fadeZone;
        }

        fadeAlpha = Math.max(0, Math.min(1, fadeAlpha));

        this.ctx.globalAlpha = particle.alpha * fadeAlpha;
        this.ctx.drawImage(
          this.gradientCanvas,
          particle.x - particle.radius,
          particle.y - particle.radius,
          particle.radius * 2,
          particle.radius * 2
        );
      }

      drawLightBar() {
        const cardHeight = 200;
        const idleHeight = cardHeight * 0.8;
        const currentHeight = this.scanningActive ? cardHeight : idleHeight;
        const drawY = (this.h - currentHeight) / 2;
        const currentFadeZone = this.scanningActive ? 5 : this.fadeZone;

        const verticalGradient = this.ctx.createLinearGradient(0, drawY, 0, drawY + currentHeight);
        verticalGradient.addColorStop(0, "rgba(255, 255, 255, 0)");
        verticalGradient.addColorStop(Math.min(0.5, currentFadeZone / currentHeight), "rgba(255, 255, 255, 1)");
        verticalGradient.addColorStop(Math.max(0.5, 1 - currentFadeZone / currentHeight), "rgba(255, 255, 255, 1)");
        verticalGradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        this.ctx.globalCompositeOperation = "lighter";

        const targetGlowIntensity = this.scanningActive ? 3.5 : 1;

        if (!this.currentGlowIntensity) this.currentGlowIntensity = 1;

        this.currentGlowIntensity += (targetGlowIntensity - this.currentGlowIntensity) * this.transitionSpeed;

        const glowIntensity = this.currentGlowIntensity;
        const lineWidth = this.lightBarWidth;
        const glow1Alpha = this.scanningActive ? 1.0 : 0.8;
        const glow2Alpha = this.scanningActive ? 0.8 : 0.6;
        const glow3Alpha = this.scanningActive ? 0.6 : 0.4;

        const coreGradient = this.ctx.createLinearGradient(
          this.lightBarX - lineWidth / 2,
          0,
          this.lightBarX + lineWidth / 2,
          0
        );
        coreGradient.addColorStop(0, "rgba(255, 255, 255, 0)");
        coreGradient.addColorStop(0.3, `rgba(255, 255, 255, ${0.9 * glowIntensity})`);
        coreGradient.addColorStop(0.5, `rgba(255, 255, 255, ${1 * glowIntensity})`);
        coreGradient.addColorStop(0.7, `rgba(255, 255, 255, ${0.9 * glowIntensity})`);
        coreGradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        this.ctx.globalAlpha = 1;
        this.ctx.fillStyle = coreGradient;

        const radius = 15;
        this.ctx.beginPath();
        (this.ctx as any).roundRect(this.lightBarX - lineWidth / 2, drawY, lineWidth, currentHeight, radius);
        this.ctx.fill();

        // USI Money magenta glow
        const glow1Gradient = this.ctx.createLinearGradient(
          this.lightBarX - lineWidth * 2,
          0,
          this.lightBarX + lineWidth * 2,
          0
        );
        glow1Gradient.addColorStop(0, "rgba(174, 0, 89, 0)");
        glow1Gradient.addColorStop(0.5, `rgba(255, 150, 200, ${0.8 * glowIntensity})`);
        glow1Gradient.addColorStop(1, "rgba(174, 0, 89, 0)");

        this.ctx.globalAlpha = glow1Alpha;
        this.ctx.fillStyle = glow1Gradient;

        const glow1Radius = 25;
        this.ctx.beginPath();
        (this.ctx as any).roundRect(this.lightBarX - lineWidth * 2, drawY, lineWidth * 4, currentHeight, glow1Radius);
        this.ctx.fill();

        const glow2Gradient = this.ctx.createLinearGradient(
          this.lightBarX - lineWidth * 4,
          0,
          this.lightBarX + lineWidth * 4,
          0
        );
        glow2Gradient.addColorStop(0, "rgba(174, 0, 89, 0)");
        glow2Gradient.addColorStop(0.5, `rgba(174, 0, 89, ${0.4 * glowIntensity})`);
        glow2Gradient.addColorStop(1, "rgba(174, 0, 89, 0)");

        this.ctx.globalAlpha = glow2Alpha;
        this.ctx.fillStyle = glow2Gradient;

        const glow2Radius = 35;
        this.ctx.beginPath();
        (this.ctx as any).roundRect(this.lightBarX - lineWidth * 4, drawY, lineWidth * 8, currentHeight, glow2Radius);
        this.ctx.fill();

        if (this.scanningActive) {
          const glow3Gradient = this.ctx.createLinearGradient(
            this.lightBarX - lineWidth * 8,
            0,
            this.lightBarX + lineWidth * 8,
            0
          );
          glow3Gradient.addColorStop(0, "rgba(174, 0, 89, 0)");
          glow3Gradient.addColorStop(0.5, "rgba(174, 0, 89, 0.2)");
          glow3Gradient.addColorStop(1, "rgba(174, 0, 89, 0)");

          this.ctx.globalAlpha = glow3Alpha;
          this.ctx.fillStyle = glow3Gradient;

          const glow3Radius = 45;
          this.ctx.beginPath();
          (this.ctx as any).roundRect(
            this.lightBarX - lineWidth * 8,
            drawY,
            lineWidth * 16,
            currentHeight,
            glow3Radius
          );
          this.ctx.fill();
        }

        this.ctx.globalCompositeOperation = "destination-in";
        this.ctx.globalAlpha = 1;
        this.ctx.fillStyle = verticalGradient;
        this.ctx.fillRect(0, drawY, this.w, currentHeight);
      }

      render() {
        const targetIntensity = this.scanningActive ? this.scanTargetIntensity : this.baseIntensity;
        const targetMaxParticles = this.scanningActive ? this.scanTargetParticles : this.baseMaxParticles;
        const targetFadeZone = this.scanningActive ? this.scanTargetFadeZone : this.baseFadeZone;

        this.currentIntensity += (targetIntensity - this.currentIntensity) * this.transitionSpeed;
        this.currentMaxParticles += (targetMaxParticles - this.currentMaxParticles) * this.transitionSpeed;
        this.currentFadeZone += (targetFadeZone - this.currentFadeZone) * this.transitionSpeed;

        this.intensity = this.currentIntensity;
        this.maxParticles = Math.floor(this.currentMaxParticles);
        this.fadeZone = this.currentFadeZone;

        this.ctx.globalCompositeOperation = "source-over";
        this.ctx.clearRect(0, 0, this.w, this.h);

        this.drawLightBar();

        this.ctx.globalCompositeOperation = "lighter";
        for (let i = 1; i <= this.count; i++) {
          if (this.particles[i]) {
            this.updateParticle(this.particles[i]);
            this.drawParticle(this.particles[i]);
          }
        }

        const currentIntensity = this.intensity;
        const currentMaxParticles = this.maxParticles;

        if (Math.random() < currentIntensity && this.count < currentMaxParticles) {
          const particle = this.createParticle();
          particle.originalAlpha = particle.alpha;
          particle.startX = particle.x;
          this.count++;
          this.particles[this.count] = particle;
        }

        const intensityRatio = this.intensity / this.baseIntensity;

        if (intensityRatio > 1.1 && Math.random() < (intensityRatio - 1.0) * 1.2) {
          const particle = this.createParticle();
          particle.originalAlpha = particle.alpha;
          particle.startX = particle.x;
          this.count++;
          this.particles[this.count] = particle;
        }

        if (intensityRatio > 1.3 && Math.random() < (intensityRatio - 1.3) * 1.4) {
          const particle = this.createParticle();
          particle.originalAlpha = particle.alpha;
          particle.startX = particle.x;
          this.count++;
          this.particles[this.count] = particle;
        }

        if (intensityRatio > 1.5 && Math.random() < (intensityRatio - 1.5) * 1.8) {
          const particle = this.createParticle();
          particle.originalAlpha = particle.alpha;
          particle.startX = particle.x;
          this.count++;
          this.particles[this.count] = particle;
        }

        if (intensityRatio > 2.0 && Math.random() < (intensityRatio - 2.0) * 2.0) {
          const particle = this.createParticle();
          particle.originalAlpha = particle.alpha;
          particle.startX = particle.x;
          this.count++;
          this.particles[this.count] = particle;
        }

        if (this.count > currentMaxParticles + 200) {
          const excessCount = Math.min(15, this.count - currentMaxParticles);
          for (let i = 0; i < excessCount; i++) {
            delete this.particles[this.count - i];
          }
          this.count -= excessCount;
        }
      }

      animate() {
        this.render();
        this.animationId = requestAnimationFrame(() => this.animate());
      }

      setScanningActive(active: boolean) {
        this.scanningActive = active;
      }

      destroy() {
        if (this.animationId) {
          cancelAnimationFrame(this.animationId);
        }
        this.particles = [];
        this.count = 0;
      }
    }

    // Initialize all systems
    const cardStream = new CardStreamController(cardStreamRef.current!, cardLineRef.current!);
    const particleScanner = new ParticleScanner(scannerCanvasRef.current!);
    (window as any).setCardScannerScanning = (active: boolean) => {
      if (particleScanner) {
        particleScanner.setScanningActive(active);
      }
    };

    // Cleanup
    return () => {
      cardStream.destroy();
      particleScanner.destroy();
      (window as any).setCardScannerScanning = null;
    };
  }, []);

  return (
    <div ref={containerRef} className="card-scanner-carousel relative w-full">
      <style jsx global>{`
        .card-scanner-carousel .card-stream {
          position: relative;
          width: 100vw;
          height: 230px;
          display: flex;
          align-items: center;
          overflow: visible;
          margin-left: calc(-50vw + 50%);
        }

        .card-scanner-carousel .card-line {
          display: flex;
          align-items: center;
          gap: 40px;
          white-space: nowrap;
          cursor: grab;
          user-select: none;
          will-change: transform;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        .card-scanner-carousel .card-line:active {
          cursor: grabbing;
        }

        .card-scanner-carousel .card-line.dragging {
          cursor: grabbing;
        }

        .card-scanner-carousel .card-wrapper {
          position: relative;
          width: 320px;
          height: 200px;
          flex-shrink: 0;
          contain: layout style;
          transform: translateZ(0);
        }

        .card-scanner-carousel .card {
          position: absolute;
          top: 0;
          left: 0;
          width: 320px;
          height: 200px;
          border-radius: 12px;
          overflow: hidden;
        }

        .card-scanner-carousel .card-normal {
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

        .card-scanner-carousel .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
          transition: all 0.3s ease;
          filter: brightness(1.1) contrast(1.1);
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.1);
        }

        .card-scanner-carousel .card-image:hover {
          filter: brightness(1.2) contrast(1.2);
        }

        .card-scanner-carousel .card-ascii {
          background: transparent;
          z-index: 1;
          position: absolute;
          top: 0;
          left: 0;
          width: 320px;
          height: 200px;
          border-radius: 12px;
          overflow: hidden;
          clip-path: inset(0 calc(100% - var(--clip-left, 0%)) 0 0);
        }

        .card-scanner-carousel .ascii-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          color: rgba(255, 255, 255, 0.75);
          font-family: 'Courier New', monospace;
          font-size: 10px;
          line-height: 12px;
          overflow: hidden;
          white-space: pre;
          margin: 0;
          padding: 0;
          text-align: left;
          vertical-align: top;
          box-sizing: border-box;
          contain: content;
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

        .card-scanner-carousel .scan-effect {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg,
            transparent,
            rgba(255, 255, 255, 0.1) 40%,
            rgba(255, 255, 255, 0.7) 50%,
            rgba(255, 255, 255, 0.1) 60%,
            transparent
          );
          animation: card-scanEffect 0.5s ease-in-out;
          pointer-events: none;
          z-index: 5;
        }

        @keyframes card-scanEffect {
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

        .card-scanner-carousel #scannerCanvas {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100vw;
          height: 250px;
          z-index: 15;
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .card-scanner-carousel .card-wrapper,
          .card-scanner-carousel .card,
          .card-scanner-carousel .card-ascii {
            width: 260px;
            height: 162px;
          }

          .card-scanner-carousel .card-stream {
            height: 190px;
          }

          .card-scanner-carousel .card-line {
            gap: 24px;
          }
        }
      `}</style>

      {/* Card Scanner Section */}
      <div className="card-scanner-section relative flex items-center justify-center min-h-[280px]">
        <canvas ref={scannerCanvasRef} id="scannerCanvas" />

        <div className="card-stream" ref={cardStreamRef}>
          <div className="card-line" ref={cardLineRef}></div>
        </div>
      </div>
    </div>
  );
}
