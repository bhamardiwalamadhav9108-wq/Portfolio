# Madhav Bhamardiwala — Personal Portfolio
> **Sustainable Business Development | Artificial Intelligence | Venture Building**

*"Building sustainable businesses through AI-powered innovation, technology, and entrepreneurial thinking."*

---

## ✦ Overview

This is the production-ready personal portfolio website for **Madhav Bhamardiwala**, engineered with a focused brand positioning at the intersection of sustainable business models, artificial intelligence, and interdisciplinary venture creation.

Designed with an editorial, dark-mode visual language inspired by advanced venture research environments, featuring:
- **Live Animated Floating Binary Digits**: A lightweight, canvas-driven background matrix of floating `0` and `1` elements with subtle illumination, speed variance, and reduced-motion compliance.
- **Synthesized Web Audio Effects**: High-precision, zero-latency futuristic feedback for nav hovers, card interactions, and button clicks synthesized via the native Web Audio API (zero external audio asset overhead).
- **Interactive Venture Sandbox**: An interactive hypothesis explorer in the Venture Lab illustrating problem statements, AI automation engines, and circular unit economics.
- **Interactive Project Case Studies**: Accessible modals providing deep dives into market challenges, strategic solutions, sustainability impacts, and technology stacks for Knotique, SWAFlibs, and Space & Health (VITALIS).
- **Direct Engagement Channels**: Configurable zero-friction connections via WhatsApp, Gmail, and LinkedIn.

---

## ✦ Core Professional Narrative

- **Primary Headline**: *Building Sustainable Businesses with AI.*
- **Professional Descriptor**: `AI-POWERED BUSINESS DEVELOPMENT / SUSTAINABLE INNOVATION`
- **Philosophy**: *"Technology should not just make businesses faster. It should help businesses become smarter, more sustainable, and more valuable."*
- **LinkedIn Profile**: [linkedin.com/in/madhav-bhamardiwala-9b900137b/](https://www.linkedin.com/in/madhav-bhamardiwala-9b900137b/)

---

## ✦ Architecture & Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript (Strict typing, `verbatimModuleSyntax`) |
| **Bundler & Build Tool** | Vite 8 + `@tailwindcss/vite` |
| **Styling** | Tailwind CSS v4 + Editorial typography (Playfair Display & Inter) |
| **Live Motion Engine** | HTML5 Canvas 2D + `requestAnimationFrame` + DPR scaling |
| **Sound Synthesis** | Web Audio API (Sine/Triangle oscillators with exponential decay) |
| **Icons** | Custom accessible SVGs & Lucide React |
| **Deployment Target** | Netlify (SPA redirects & HTTP security headers included) |

---

## ✦ Repository Structure

```
├── public/
│   ├── favicon.svg             # Illuminated +MB monogram favicon
│   ├── _redirects              # Netlify SPA fallback redirect
│   └── images/
│       └── projects/           # High-resolution project artwork & vector schemas
│           ├── wildflower-bouquet.svg
│           ├── swaf-character.svg
│           ├── vitalis-health-monitor.png
│           ├── market-agent.svg
│           ├── circular-model.svg
│           └── bio-algo.svg
├── src/
│   ├── components/
│   │   ├── BinaryBackground.tsx  # Live floating binary digits canvas
│   │   ├── Navbar.tsx            # Floating glass nav with active pill indicator
│   │   ├── Hero.tsx              # Headline, narrative & Mission Timeline
│   │   ├── MissionTimeline.tsx   # Trajectory nodes from 2023 to 2026+
│   │   ├── ImpactStats.tsx       # Horizontal metric highlights
│   │   ├── FeaturedProjects.tsx  # Primary cards (Knotique, SWAFlibs, Space & Health)
│   │   ├── ProjectCard.tsx       # Reusable card with illumination & hover states
│   │   ├── ProjectModal.tsx      # Comprehensive case study dialog
│   │   ├── CurrentFocus.tsx      # 4 core capability pillars
│   │   ├── Icons.tsx             # Accessible brand SVGs (LinkedIn, WhatsApp, Gmail)
│   │   └── Footer.tsx            # Brand sign-off & quick actions
│   ├── sections/
│   │   ├── About.tsx             # Interdisciplinary mindset & systems philosophy
│   │   ├── Work.tsx              # Full project gallery with category filtering
│   │   ├── Research.tsx          # 6 research inquiries with stage badges
│   │   ├── VentureLab.tsx        # Interactive business hypothesis explorer
│   │   └── Contact.tsx           # Direct dispatch via Email and WhatsApp
│   ├── data/
│   │   ├── navigation.ts         # Navigation items & social destinations
│   │   ├── projects.ts           # Centralized project schemas & case studies
│   │   ├── timeline.ts           # Trajectory roadmap data
│   │   └── stats.ts              # Editable impact metrics
│   ├── utils/
│   │   └── soundEffects.ts       # Synthesized Web Audio API sound effects engine
│   ├── App.tsx                   # Main layout coordinator & IntersectionObserver
│   ├── index.css                 # Custom scrollbar, glow utilities & base styles
│   └── main.tsx                  # Application entry point
├── netlify.toml                  # Netlify production build configuration
├── vite.config.ts                # Vite plugins & configuration
└── package.json                  # Scripts & dependencies
```

---

## ✦ Getting Started & Local Development

### Prerequisites
- Node.js (v18.0.0 or higher recommended, tested on Node v24)
- npm (v9.0.0 or higher)

### 1. Installation
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The application will launch at `http://localhost:5173/`.

### 3. Production Build
```bash
npm run build
```
Generates an optimized bundle in the `dist/` directory.

### 4. Local Production Preview
```bash
npm run preview
```

---

## ✦ Netlify Deployment Guide

The repository is pre-configured with `netlify.toml` and `public/_redirects` for automatic deployment.

### Option A: Deploy via Netlify CLI
```bash
# 1. Install Netlify CLI if not already installed
npm install -g netlify-cli

# 2. Login to Netlify
netlify login

# 3. Build & Deploy
npm run build
netlify deploy --prod --dir=dist
```

### Option B: Deploy via GitHub (Continuous Deployment)
1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Madhav Bhamardiwala Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. In the [Netlify Dashboard](https://app.netlify.com/):
   - Click **Add new site** > **Import an existing project**.
   - Select your GitHub repository.
   - Netlify will automatically detect settings from `netlify.toml`:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click **Deploy site**.

---

## ✦ Quality & Audit Verification

- **Accessibility**: Semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), keyboard navigation, `aria-label` attributes on icon actions, visible focus rings, and high contrast text ratios.
- **Performance**: Zero external media requests for sound effects; lightweight SVGs; canvas animation throttled on tab blur; reduced-motion query listener.
- **Responsiveness**: Tested across mobile (320px–767px), tablet (768px–1023px), standard desktop (1024px–1439px), and large displays (1440px+).
