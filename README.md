# DevDigit Solutions — Next.js 14 + TypeScript

Full multi-page site with glassmorphism + neon effects, scroll-driven animations, Framer Motion & GSAP.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Pages

| Route      | Description                                        |
|------------|----------------------------------------------------|
| `/`        | Dashboard hero + Why Choose Us + Services (scroll) |
| `/about`   | About hero with parallax, GSAP char reveal, team   |
| `/contact` | Contact hero with neon cards, parallax, particles  |

## Project Structure

```
devdigit/
├── app/
│   ├── globals.css                         # CSS vars, glassmorphism, neon utils
│   ├── layout.tsx                          # Root layout — Outfit + Syne fonts
│   ├── page.tsx                            # Home page
│   ├── about/page.tsx                      # About page
│   └── contact/page.tsx                    # Contact page
│
├── components/
│   ├── layout/
│   │   ├── PageShell.tsx                   # Shared wrapper (SideNav + TopNav)
│   │   ├── SideNav.tsx                     # Animated collapsible sidebar
│   │   │                                   #  Icons: Home/Work/Services/Results/Contact/Social
│   │   └── TopNav.tsx                      # Glass topbar: About|Process|Testimonials|Pricing|Blog
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx                 # GSAP word-reveal headline
│   │   ├── LiveProjectCard.tsx             # Device mockups with hover lift
│   │   ├── AnalyticsCard.tsx               # SVG path-draw chart + counters
│   │   ├── BrandingCard.tsx                # Logo + colour swatch hover
│   │   ├── ClientFeedbackCard.tsx          # Star rating + heart animation
│   │   ├── PerformanceCard.tsx             # SVG circular gauge + bars
│   │   ├── WhyChooseUs.tsx                 # 6-card grid, scroll inView reveal
│   │   ├── ServicesSection.tsx             # 6 scroll-driven service slides
│   │   │                                   #  Each alternates left/right on scroll
│   │   ├── about/
│   │   │   └── AboutHero.tsx               # Full-screen hero, GSAP char enter,
│   │   │                                   #  parallax bg, team avatars, stat cards
│   │   └── contact/
│   │       └── ContactHero.tsx             # Full-screen hero, GSAP word skew,
│   │                                       #  contact method cards, neon particles
│   │
│   └── ui/
│       └── AnimatedBackground.tsx          # Floating orbs + grid mesh
│
└── hooks/
    └── useScrollProgress.ts                # useScroll + useTransform helpers

```

## Dependencies

```
next 14 · framer-motion 11 · gsap 3 · lucide-react · clsx · tailwindcss 3
```

## Key Animation Techniques

### SideNav
- `animate={{ width }}` spring collapse/expand (64 ↔ 200px)
- `layoutId="active-sidenav"` — pill slides between items
- Staggered icon entrance via `initial/animate` with index delay
- Label width-expand on open via `width: 0 → auto`
- Tooltip popover when collapsed

### ServicesSection (scroll-driven)
- `useScroll({ target: ref, offset: ["start 0.85","end 0.15"] })` per slide
- `useTransform(scrollYProgress, ...)` drives `x`, `opacity`, `scale`
- Alternating left/right slides (side: "left" | "right")
- Icon inner ring counter-rotates via `animate={{ rotate: -360 }}`
- Feature tags stagger in with `useInView`

### About & Contact Heroes
- GSAP `.char` / `.word` split-text entrance with `rotateX` / `skewY`
- `useScroll` parallax on background layer vs content layer
- `useTransform(scrollYProgress, [0,1], ["0%","30%"])` for bg parallax
- Neon scan line animated across viewport height on loop
- Floating 16-particle field with randomised sizes + durations
