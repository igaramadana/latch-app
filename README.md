# Latch — Proven Security SaaS Data Security

[![Live Demo](https://img.shields.io/badge/Live%20Demo-latch--app--chi.vercel.app-5E76FF?style=flat-square&logo=vercel&logoColor=white)](https://latch-app-chi.vercel.app)
[![Astro](https://img.shields.io/badge/Astro-7.4-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=white)](https://gsap.com)

Marketing and onboarding web application for **Latch** — a cloud-native continuous security and identity-aware protection platform. Built as a static Astro 7 frontend with Tailwind CSS v4, TypeScript, GSAP (`ScrollTrigger`, `SplitText`, `Flip`), Lenis smooth scrolling, and Astro `ClientRouter` View Transitions, deployed globally on Vercel Edge CDN.

![Latch Home Page Preview](docs/previews/home-desktop.png)

---

## Live Preview

- **Production:** https://latch-app-chi.vercel.app
- **Repository:** https://github.com/igaramadana/latch-app

---

## Page Previews

|                Platform (`/platform`)                |                Solutions (`/solutions`)                |
| :--------------------------------------------------: | :----------------------------------------------------: |
| ![Platform Page](docs/previews/platform-desktop.png) | ![Solutions Page](docs/previews/solutions-desktop.png) |

|                Pricing (`/pricing`)                |                Resources (`/resources`)                |
| :------------------------------------------------: | :----------------------------------------------------: |
| ![Pricing Page](docs/previews/pricing-desktop.png) | ![Resources Page](docs/previews/resources-desktop.png) |

|             Blog Detail (`/resources/[slug]`)              |                Careers (`/careers`)                |
| :--------------------------------------------------------: | :------------------------------------------------: |
| ![Blog Detail Page](docs/previews/blog-detail-desktop.png) | ![Careers Page](docs/previews/careers-desktop.png) |

|                Login (`/login`)                |                Sign Up (`/signup`)                |
| :--------------------------------------------: | :-----------------------------------------------: |
| ![Login Page](docs/previews/login-desktop.png) | ![Sign Up Page](docs/previews/signup-desktop.png) |

### Responsive Previews

|                                  Tablet (`768px`)                                  |                                  Mobile (`375px`)                                  |
| :--------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------: |
| <img src="docs/previews/home-tablet.png" alt="Latch Tablet Preview" width="420" /> | <img src="docs/previews/home-mobile.png" alt="Latch Mobile Preview" width="240" /> |

---

## Key Features

- **17 Static Routes:** 8 primary pages (`Home`, `Platform`, `Solutions`, `Pricing`, `Resources`, `Careers`, `Login`, `Sign Up`) plus 9 statically generated blog detail pages (`/resources/[slug]`) powered by `src/lib/blog-data.ts`.
- **Editorial Blog Detail Experience:** 2-column layout with a sticky left sidebar (Author, Date, interactive Table of Contents with `IntersectionObserver` scrollspy, X / LinkedIn / Copy Link share actions, and CTA), Key Takeaways, structured sections/callouts, and Related Articles.
- **Interactive UI Flows:**
  - **Home Use Cases:** 5-second linear GSAP border-bottom progress loader with auto-advancing showcase, off-screen/hidden-tab pause, and instant manual override.
  - **Resources Filtering:** Live search (`#resources-search`), sliding GSAP active tab indicator, 2-phase choreographed GSAP Flip & staggered category transitions, and pagination.
  - **Pricing & Auth:** Monthly/Yearly billing switch (`-20%`), interactive feature hint popovers, password visibility toggle, and 2-step registration form with dial code selector.
- **Smooth Page Transitions & Motion System:**
  - Viewport-locked Astro `ClientRouter` root transitions (`::view-transition-old/new(root)`) with pinned navbar (`site-nav`) and a subtle top progress bar — eliminating scrolled-page flash and hero double-fade.
  - Centralized Calm motion tokens (`--ease-out-calm`, `--ease-in-calm`, `--dur-page-out`, `--dur-page-in`) in `src/styles/global.css`, unified header stagger, `top 70%` reveal thresholds, and full `prefers-reduced-motion: reduce` support.
- **Performance & Asset Optimization:** All 28 raster assets optimized to `.webp` (-75.6% payload reduction from 2.18 MB to 0.53 MB), responsive `srcset` thumbnails, lazy loading below the fold, and preloaded `SeasonCollectionVF-TRIAL.woff2` variable display font.

---

## Tech Stack

| Category                      | Technology                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------- |
| **Framework**                 | Astro 7.4.0 (Static Site Generation, dynamic `[slug]` routes, `ClientRouter`) |
| **Language**                  | TypeScript (`astro/tsconfigs/strict`), HTML5                                  |
| **Styling**                   | Tailwind CSS v4.3.3 (`@tailwindcss/vite`) & CSS custom properties             |
| **Animation & Scroll**        | GSAP 3.15.0 (`ScrollTrigger`, `SplitText`, `Flip`) & Lenis 1.3.27             |
| **Typography**                | `Season VF-TRIAL` (local variable font), `Inter`, `Inter Tight`               |
| **Package Manager & Runtime** | `pnpm`, Node.js `>= 22.22.0`                                                  |
| **Hosting**                   | Vercel Edge CDN                                                               |

---

## Routes Overview (17 Static Pages)

| Route               | Source                             | Description                                                                                       |
| ------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------- |
| `/`                 | `src/pages/index.astro`            | Home landing page (Hero, TrustedBy, WhyItMatters, HowItWorks, Features, UseCases, SecurityImpact) |
| `/platform`         | `src/pages/platform.astro`         | Platform architecture, 4 security layers, bento capabilities, benefits, and steps                 |
| `/solutions`        | `src/pages/solutions.astro`        | Security solutions overview, feature chips, and 6 use-case cards                                  |
| `/pricing`          | `src/pages/pricing.astro`          | 3 pricing tiers with Monthly/Yearly toggle, Compare Plans matrix, FAQ, and Testimonials           |
| `/resources`        | `src/pages/resources.astro`        | Searchable 9-article hub with GSAP category tabs, pagination, and FAQ                             |
| `/resources/[slug]` | `src/pages/resources/[slug].astro` | 9 statically generated blog detail pages backed by `src/lib/blog-data.ts`                         |
| `/careers`          | `src/pages/careers.astro`          | Mission hero, 6 perks, scroll-linked hiring steps, and open roles by department                   |
| `/login`            | `src/pages/login.astro`            | Standalone bare layout with OAuth buttons (Google, GitHub, SSO) and email/password form           |
| `/signup`           | `src/pages/signup.astro`           | Standalone bare layout with 2-step registration UI and country dial code selector                 |

---

## Project Structure

```text
latch/
├── docs/
│   └── previews/                 # README desktop, tablet, and mobile preview screenshots
├── public/
│   ├── fonts/                    # Local SeasonCollectionVF-TRIAL.woff2 variable font
│   └── images/                   # Optimized .webp and .svg assets organized by page/section
├── src/
│   ├── components/
│   │   ├── Navbar.astro          # Fixed responsive header & mobile drawer
│   │   ├── CtaButton.astro       # Reusable CTA button primitive
│   │   └── sections/             # Modular page sections (home, platform, solutions, pricing, resources, careers, auth, shared)
│   ├── layouts/
│   │   └── BaseLayout.astro      # Root HTML shell, ClientRouter, progress bar, Lenis & GSAP init
│   ├── lib/
│   │   ├── nav-data.ts           # Primary navigation links
│   │   └── blog-data.ts          # Centralized 9-article dataset & getRelatedPosts() helper
│   ├── pages/                    # 8 primary routes + resources/[slug].astro (17 static routes total)
│   ├── scripts/
│   │   ├── motion.ts             # Centralized GSAP timelines, ScrollTrigger reveals & blogDetailIntro
│   │   └── smooth-scroll.ts      # Lenis smooth scroll synced to GSAP ticker
│   └── styles/
│       ├── global.css            # Tailwind v4 @theme tokens, breakpoints, Calm motion & View Transitions
│       └── typography.css        # Season VF-TRIAL @font-face declarations
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 22.22.0`
- **pnpm** (recommended; lockfile managed via `pnpm-lock.yaml`)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/igaramadana/latch-app.git
cd latch-app

# 2. Install dependencies
pnpm install

# 3. Start local dev server (http://localhost:4321)
pnpm dev
```

### Available Commands

| Command        | Description                                                     |
| -------------- | --------------------------------------------------------------- |
| `pnpm install` | Install dependencies deterministically from `pnpm-lock.yaml`    |
| `pnpm dev`     | Start local Astro development server at `http://localhost:4321` |
| `pnpm build`   | Build all 17 static HTML routes and assets into `./dist/`       |
| `pnpm preview` | Serve the production `./dist/` build locally for verification   |

---

## Deployment

This repository is connected directly to **Vercel**:

- **`develop`** (and `feature/*` / `fix/*` branches) → automatically builds isolated Staging Preview URLs.
- **`main`** → automatically builds (`pnpm build`) and deploys to production at [latch-app-chi.vercel.app](https://latch-app-chi.vercel.app).
