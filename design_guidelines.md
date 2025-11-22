# Ultra-Modern Cleaning Company Landing Page - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Airbnb's clean aesthetics, Apple's minimalism, and modern SaaS landing pages with enhanced interactive elements and glassmorphism effects.

## Core Design Elements

### A. Color Palette
- **Primary**: Tiffany Blue (#0ABAB5, #81D8D0, #B2E5E0)
- **Secondary**: White (#FFFFFF), Cream (#FFFEF7)
- **Accent**: Deep Charcoal (#2D3142), Coral (#FF6B6B), Gold (#FFD700)
- **Gradients**: Tiffany to white, tiffany to turquoise, holographic shimmer effects

### B. Typography
- **Headings**: Modern sans-serif (Inter/Poppins), bold weights (700-800)
- **Body**: Clean sans-serif, regular (400) and medium (500)
- **Pricing**: Large display numbers with tabular numerals
- **Russian/Georgian language support required**

### C. Layout System
**Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
**Container**: max-w-7xl for content sections
**Grid**: 12-column grid for flexible layouts

## Section-by-Section Design Specifications

### 1. Hero Section - Split Reveal Design
- **Layout**: Full viewport height split vertically (50/50)
- **Left Half**: Immersive full-height transformation video/animation background
- **Right Half**: Floating 3D glassmorphism card with:
  - Animated rotating logo (mouse-responsive)
  - Liquid text effect headline
  - Interactive bubble elements (clickable/poppable)
  - Glowing price tag showing starting prices
  - Dual CTAs: "Волшебное преображение" + "Узнать цену"
- **Divider**: Animated vertical line with rising particles/bubbles
- **Background**: Animated gradient mesh with organic shapes
- **Interactive**: Mouse trail with sparkle particles, scroll-triggered merge animation

### 2. Services Section - Interactive Room Explorer
- **Layout**: Bento grid with varied card sizes (2-4 columns on desktop, stack mobile)
- **Design**: Each service card features unique hover animations (lift + tiffany glow)
- **Services** (7 total):
  - Поддерживающая уборка (sparkles icon)
  - Генеральная уборка (star burst icon)
  - Уборка после ремонта (construction to clean icon)
  - Удаление плесени (shield icon)
  - Химчистка мебели (sofa icon)
  - Стирка и глажка (clothes icon)
  - Мойка окон (window sparkle icon)
- **Interaction**: Click reveals modal with pricing/booking
- **Background**: Subtle grid with floating cleaning icons

### 3. Pricing Section - Interactive Calculator (Hero Feature)
- **Layout**: Full-width section with 3D/isometric apartment builder
- **Visual Model**: Apartment builds as user selects rooms
- **Selection Interface**:
  - Room type cards: Studio, 1-room, 2-room, 3-room
  - Service tabs: Поддерживающая | Генеральная | После ремонта
  - Additional options: Extra rooms, Windows, Kitchen only
- **Real-time Display**: Large animated price number with morphing transitions
- **Pricing Cards** (3 main tiers):
  - Regular Cleaning (Tiffany gradient): 70-150₾
  - Deep Cleaning (Gold gradient, "Most Popular" badge): 100-220₾
  - Post-Renovation (Coral accent): 280-400₾
- **Additional Services**: Expandable accordion with laundry/ironing details
- **Sticky Bottom Bar**: Calculated price + "Заказать" button
- **Card Effects**: Unique hover animations (lift + glow + particles)
- **Currency**: ₾ symbol with subtle shimmer effect

### 4. Why Choose Us - Floating Stats Galaxy
- **Layout**: Dark tiffany gradient background with orbital positioning
- **Interactive Bubbles**: Stats float like planets, react to mouse proximity
- **Stats** (5 key metrics with animated counters):
  - 1000+ довольных клиентов
  - 5 лет опыта
  - Eco-friendly продукты (pulsing leaf icon)
  - Обученные специалисты (certificate)
  - Гарантия качества (shield checkmark)
- **Visual**: Connecting glowing lines between bubbles
- **Interaction**: Hover expands details, bubbles slowly orbit

### 5. Process Section - Journey Timeline
- **Layout**: Horizontal scroll-driven path with curvy SVG line
- **Steps** (5 total with 3D icons):
  1. Онлайн заявка (phone morphing)
  2. Выбор даты (calendar flipping)
  3. Приезд команды (van driving)
  4. Волшебство уборки (sparkle burst)
  5. Идеальный результат (checkmark + confetti)
- **Animation**: Dashed line fills as user scrolls
- **Interaction**: Click step reveals side panel details
- **Background**: Gradient changes color per step

### 6. Testimonials - Social Proof Wall
- **Layout**: Pinterest-style masonry grid (2-4 columns)
- **Card Types**:
  - Video testimonials (auto-play hover)
  - Photo before/after sliders
  - Text reviews with animated 5-star ratings
  - Instagram-style posts
- **Animations**: Staggered fade-in on scroll, hover lift with shadow
- **Filter Tabs**: Все отзывы | С фото | Видео
- **Trust Badges**: Google/Facebook rating widgets

### 7. Contact/Booking - Magic Booking Experience
- **Trigger**: Fullscreen overlay on "Заказать уборку" click
- **Multi-Step Form** (5 steps with visual progress):
  1. Service type (large visual cards)
  2. Apartment configuration (interactive room builder)
  3. Date & time (calendar with availability)
  4. Contact details (minimal elegant inputs)
  5. Confirmation (animated summary)
- **Progress Bar**: Liquid fill effect at top
- **Transitions**: Slides from right with checkmark completions
- **Real-time**: Sticky corner price updates
- **Input Animations**: Floating labels, underline glow, shake on error
- **Success State**: Confetti burst + checkmark morphing
- **Background**: Blurred backdrop with glassmorphism card
- **Alternative**: Floating WhatsApp/Telegram/Phone buttons with pulse

### 8. Footer - Delightful Ending
- **Background**: Dark tiffany gradient with subtle texture
- **Layout**: 4-column grid (responsive stack)
  - Logo + tagline (animated)
  - Quick links (Services, Prices, About)
  - Contact info (hover-to-reveal)
  - Newsletter signup (glow effect)
- **Social Icons**: Floating with lift on hover, brand color transitions
- **Bottom Bar**: Copyright, payment icons (scroll-triggered animation), language switcher (RU/EN/GE flags)
- **Back-to-Top**: Circular rocket button with scroll progress border fill

## Component Library

### Buttons
- Primary CTA: Tiffany gradient, white text, glow effect on hover
- Secondary: White with tiffany border, fills on hover
- Glassmorphism: Backdrop blur, subtle white border, tiffany tint
- **Hover States**: Scale transform, shadow expansion, ripple effect

### Cards
- Service Cards: White background, tiffany accent, hover lift + glow
- Pricing Cards: Gradient backgrounds per tier, shadow on hover
- Testimonial Cards: White with subtle shadow, lift on hover
- Glassmorphism Cards: Backdrop blur 20px, border white 20% opacity

### Forms
- Input Fields: Bottom border only, floating labels, tiffany focus underline
- Error States: Red glow + gentle shake animation
- Success States: Green checkmark with fade-in
- Multi-step: Progress dots with fill animation

### Icons
- Size Range: 16px - 64px depending on context
- Style: Outline or filled based on hierarchy
- Animations: Pulse, rotate, morph on interaction

## Animation Specifications

### Scroll-Triggered
- Elements fade/slide in at 50% viewport visibility
- Stagger delays: 0.1s between sequential items
- Timeline path draws 0.2s per segment

### Hover Interactions
- Cards: Transform scale 1.05, translate Y -8px, shadow expansion
- Buttons: Scale 1.02, glow intensity increase
- Images: Zoom 1.1x with overflow hidden

### Continuous Animations
- Floating elements: Gentle 3s up/down movement
- Gradient mesh: Slow 20s organic shape morphing
- Particles: Random drift with 5-10s cycles

### Micro-Interactions
- Counter animations: 2s count-up with easing
- Star ratings: Sequential fill (0.1s stagger)
- Checkmarks: Draw path animation 0.4s
- Form focus: Underline expand from center 0.3s

## Images
- **Hero Section**: Yes - transformation video/animated background showing before/after cleaning
- **Services**: Icon-based, no large images
- **Testimonials**: Customer photos, before/after cleaning images
- **Footer**: No images

## Accessibility
- Keyboard navigation for all interactive elements
- ARIA labels for icons and animations
- Reduced motion support for animation-sensitive users
- High contrast maintained across all color combinations
- Focus indicators visible on all interactive elements