# New GSAP Landing Page Design Plan

Inspired by Wise's clean, modern approach with bold lime-green branding and clear value proposition.

---

## 🎨 Design System

### Color Palette
```css
--lime-green: #9FE870      /* Primary CTA, highlights */
--lime-green-hover: #8BC34A /* Hover states */
--dark-green: #1E4620       /* Dark sections, contrast */
--forest-green: #2D5016     /* Secondary dark */
--light-bg: #F8F9FA         /* Subtle backgrounds */
--white: #FFFFFF            /* Cards, content */
--black: #1A1A1A            /* Text */
--gray-600: #6B7280         /* Secondary text */
```

### Typography
- **Hero Headlines:** 56-72px, Bold, Black
- **Section Titles:** 40-48px, Bold
- **Body Text:** 18-20px, Regular
- **Small Text:** 14-16px, Regular

### Spacing
- Sections: 120-160px vertical padding
- Cards: 32-40px padding
- Elements: 24-32px gaps

---

## 📐 New Section Structure

### 1. Hero Section - "Send Money Globally"
**Layout:** Split screen
- **Left:** Bold headline + subtext + CTA button
- **Right:** Floating calculator card (interactive)

**Elements:**
- Lime-green background (#9FE870)
- Large headline: "Send Money Globally For Less"
- Subtext highlighting savings
- Dark green CTA button
- Calculator card: Send EUR → Receive USD with real-time conversion
- Rainbow gradient underline on card

**GSAP Animations:**
- Hero text: Character-by-character reveal
- Calculator card: Float in from right with spring
- Background: Subtle gradient animation
- Numbers: Counting animation when visible

---

### 2. Comparison Section - "No Hidden Fees"
**Layout:** Centered content + provider comparison cards

**Elements:**
- White/light gray background
- Bold headline: "NO HIDDEN FEES"
- Subtext: "Banks inflate exchange rates..."
- Comparison grid: 4 provider cards (GlobalPay, Bank, PayPal, Other)
  - GlobalPay card highlighted in lime-green
  - Shows: Amount received, Exchange rate, Fees, Total cost
- "Show more providers" link

**GSAP Animations:**
- Cards: Stagger reveal from bottom
- GlobalPay card: Pulse/glow effect
- Numbers: Count-up animation
- Hover: Lift effect with shadow

---

### 3. Feature Cards Section - "Do More with GlobalPay"
**Layout:** 3-column grid

**Elements:**
- Light background
- Section title: "Haz más con GlobalPay" (Or: "More with GlobalPay")
- 3 white cards with rounded corners:
  1. **Receive Money Fast** - Balance display mockup
  2. **Spend Abroad** - Green card mockup
  3. **Earn Interest** - Growth chart

**GSAP Animations:**
- Cards: Stagger slide-up with scale
- Icons/Images: Rotate and scale on scroll
- Hover: Card lifts, inner content shifts

---

### 4. Phone Mockup Section - "Money Moves with You"
**Layout:** Two-column (alternating)

**Elements:**
- First row: Phone mockup left, text right
- Second row: Text left, phone mockup right
- Real iPhone mockups with app screens
- Lime-green CTAs

**GSAP Animations:**
- Phone: Parallax on scroll (moves slower)
- Text: Slide from opposite direction
- Phone screens: Carousel/slider effect
- Background: Subtle color shift

---

### 5. Dark CTA Section - "Built for Business"
**Layout:** Centered content on dark green background

**Elements:**
- Dark green background (#1E4620)
- Lime-green text for headline
- White body text
- Icon in circle (briefcase)
- Two buttons: "Try Demo" (lime-green) + "Learn More" (outline)
- Stats: "700,000+ businesses trust us"

**GSAP Animations:**
- Content: Fade-in with upward slide
- Icon: Subtle rotation + glow
- Buttons: Magnetic hover effect
- Background: Gradient shift

---

### 6. Security Section - "Your Money is Protected"
**Layout:** Split content + icon grid

**Elements:**
- White background
- Left: Headline + description + CTA
- Right: Large 3D lock icon (animated)
- Bottom: 3-column security features grid
  - Fraud protection team
  - 2FA authentication
  - Regulated institutions

**GSAP Animations:**
- Lock icon: 3D rotation on scroll
- Feature icons: Stagger pop-in
- Text: Sequential reveal
- Lock: Pulse on hover

---

### 7. Final CTA Section - Simple & Bold
**Layout:** Centered

**Elements:**
- Lime-green background
- Large headline: "Ready to Save on Transfers?"
- Two CTAs: "Get Started" + "See Pricing"
- Small trust badges below

**GSAP Animations:**
- Content: Scale-up entrance
- Buttons: Elastic bounce
- Background: Radial gradient pulse

---

## 🎬 GSAP Animation Strategy

### Hero Section
```tsx
- Timeline sequence:
  1. Lime-green background fade-in (0.5s)
  2. Headline character-by-character (0.03s stagger)
  3. Subtext fade + slide (0.6s)
  4. CTA button scale with elastic (0.5s)
  5. Calculator card float-in from right (0.8s)
  6. Number counting animation (2s)
```

### Scroll-Based Animations
```tsx
- All sections: ScrollTrigger at 75% viewport
- Cards: Batch reveal with stagger (0.15s)
- Numbers: Count-up on scroll into view
- Images: Subtle parallax (0.3-0.5 speed)
- Backgrounds: Color shifts with scrub
```

### Interactive Elements
```tsx
- Calculator: Real-time number updates with GSAP
- Comparison cards: Hover lift (y: -10px)
- Phone mockups: Swipeable carousel
- Icons: Rotate on hover (rotation: 360)
- Buttons: Magnetic cursor effect
```

### Performance
```tsx
- Force 3D transforms
- Will-change on animated elements
- ScrollTrigger batch processing
- Reduced motion support
- GPU-accelerated properties only
```

---

## 🏗️ Implementation Plan

### Phase 1: Core Structure
1. Create new color scheme CSS variables
2. Build hero section with calculator card
3. Implement lime-green theme throughout

### Phase 2: Key Sections
1. Comparison section with provider cards
2. Feature cards with product mockups
3. Phone mockup alternating layout

### Phase 3: GSAP Enhancement
1. Hero timeline animations
2. ScrollTrigger for all sections
3. Interactive calculator with GSAP
4. Phone carousel/slider
5. Magnetic hover effects

### Phase 4: Polish
1. Dark CTA section
2. Security section with 3D icon
3. Final CTA with gradient animation
4. Mobile responsiveness
5. Performance testing

---

## 🎯 Key Differentiators from Original

| Aspect | Original | New Design |
|--------|----------|------------|
| **Color** | Pink/Purple (#FB3A7C) | Lime Green (#9FE870) |
| **Style** | Tech/SaaS, dark | Finance/Fresh, bright |
| **Sections** | 8 complex sections | 7 focused sections |
| **CTA Strategy** | Multiple CTAs | Clear primary action |
| **Imagery** | Abstract tech | Real product mockups |
| **Trust Building** | Stats cards | Comparison proof |
| **Tone** | Enterprise B2B | Accessible, transparent |

---

## 📱 Mobile Strategy

- Stack two-column layouts
- Calculator card becomes full-width
- Comparison grid: 2x2 on mobile
- Phone mockups: Single column with padding
- Reduce font sizes proportionally
- Maintain touch-friendly button sizes (44px min)

---

## ✅ Success Metrics

**Visual:**
- Bold lime-green creates instant brand recognition
- Clean white cards provide breathing room
- Product mockups increase trust and relatability

**Functional:**
- Interactive calculator demonstrates value immediately
- Comparison section builds trust through transparency
- Clear CTAs guide users to action

**Technical:**
- 60fps animations
- <3s load time
- Accessibility: WCAG AA compliant
- SEO: Structured data, meta tags

---

*Let's build this!* 🚀
