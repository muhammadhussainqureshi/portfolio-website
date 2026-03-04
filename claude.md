# CLAUDE.md — Portfolio Website: Muhammad Hussain

AI/ML Engineer & Data Scientist personal portfolio.
Design philosophy: Apple-esque minimalism. No clutter, no noise — only intentional elements.

---

## 1. Project Overview

**Purpose:** A personal portfolio that communicates deep technical expertise in AI/ML and Data Science
without overwhelming the visitor. Every section earns its place.

**Audience:** Technical recruiters, engineering leads, research teams, and collaborators.

**Core message:** "I build intelligent systems that work."

**Tone:** Confident, precise, understated. No buzzwords, no fluff.
Let the work speak — not the copy.

---

## 2. Design Philosophy

### Apple-esque Minimalism
- White space is a design element, not wasted space.
- If a component does not directly serve the user's understanding, remove it.
- One primary action per screen section.
- Typography does the heavy lifting — not icons, gradients, or decorations.
- Animations are purposeful and subtle. Nothing draws attention to itself.

### Visual Hierarchy Rules
- Only three levels of visual weight: primary (headings), secondary (body), tertiary (labels/captions).
- Never compete with your content — UI chrome should be invisible.
- Mobile-first, not mobile-afterthought.
- Grid: strict 12-column. Never break it.

### What This Site Is NOT
- Not a dark-mode neon "developer aesthetic" site.
- Not an animated particle background or parallax-heavy experience.
- Not a skills-bar-percentage dashboard.
- Not a wall of tech logos.

---

## 3. Color Palette

All colors defined as CSS custom properties in `:root`.

```css
:root {
  /* Base */
  --color-bg:        #FFFFFF;
  --color-surface:   #F5F5F7;   /* Apple's off-white surface */
  --color-border:    #D2D2D7;   /* Apple's light separator */

  /* Text */
  --color-text-primary:   #1D1D1F;   /* Apple near-black */
  --color-text-secondary: #6E6E73;   /* Apple gray */
  --color-text-tertiary:  #AEAEB2;   /* Apple light gray */

  /* Accent — one accent only */
  --color-accent:       #0071E3;   /* Apple blue */
  --color-accent-hover: #0077ED;

  /* Semantic */
  --color-success:   #34C759;
  --color-error:     #FF3B30;
}
```

**Rule:** Never introduce a new color without removing one. Palette is capped at these tokens.

---

## 4. Typography

Stack: `SF Pro Display` → `Inter` → `-apple-system` → `BlinkMacSystemFont` → `sans-serif`

```css
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace;

  /* Type scale */
  --text-xs:   0.75rem;    /* 12px — labels, captions */
  --text-sm:   0.875rem;   /* 14px — secondary body */
  --text-base: 1rem;       /* 16px — primary body */
  --text-lg:   1.125rem;   /* 18px */
  --text-xl:   1.25rem;    /* 20px */
  --text-2xl:  1.5rem;     /* 24px */
  --text-3xl:  1.875rem;   /* 30px */
  --text-4xl:  2.25rem;    /* 36px */
  --text-5xl:  3rem;       /* 48px */
  --text-hero: clamp(2.5rem, 6vw, 5rem); /* Fluid hero */

  /* Weight */
  --weight-regular:  400;
  --weight-medium:   500;
  --weight-semibold: 600;
  --weight-bold:     700;

  /* Line height */
  --leading-tight:   1.2;
  --leading-normal:  1.5;
  --leading-relaxed: 1.7;

  /* Letter spacing */
  --tracking-tight:  -0.03em;  /* Large headings */
  --tracking-normal: 0;
  --tracking-wide:   0.05em;   /* Small caps, labels */
}
```

**Rules:**
- Hero and section headings: `var(--text-hero)` or `--text-4xl`, weight 700, tracking `-0.03em`.
- Body: `--text-base`, weight 400, leading `--leading-relaxed`.
- Code snippets: `--font-mono`, `--text-sm`.
- No justified text. Left-align everything.

---

## 5. Spacing System

8px base unit. All spacing is a multiple of 8.

```
4px   → --space-1   (micro gap)
8px   → --space-2
16px  → --space-4
24px  → --space-6
32px  → --space-8
48px  → --space-12
64px  → --space-16
96px  → --space-24
128px → --space-32  (section padding)
```

Section vertical padding: minimum `--space-24` (96px) top and bottom.

---

## 6. Layout & Grid

- Max content width: `1120px`, centered.
- Page padding (inline): `clamp(24px, 5vw, 80px)`.
- Grid: 12 columns, `gap: 24px`.
- No horizontal scroll ever.

---

## 7. Page Sections

Single-page application with smooth scroll navigation. Sections in order:

### 7.1 Navigation
- Fixed top bar, height `60px`.
- Logo/name left. Nav links right.
- Background: `rgba(255,255,255,0.85)` with `backdrop-filter: blur(20px)` (Apple glass effect).
- Nav links: `--text-sm`, `--weight-medium`. No underlines. Color: `--color-text-secondary`.
- Active link: `--color-text-primary`.
- On scroll > 40px: add `border-bottom: 1px solid var(--color-border)`.
- Mobile: hamburger → full-screen overlay menu.

### 7.2 Hero
- Full viewport height (`100svh`) on first load.
- Left-aligned text.
- Content structure:
  ```
  [Micro label]        e.g. "AI/ML Engineer · Data Scientist"
  [Name — H1]         Large, bold, tight tracking
  [One-line tagline]  Secondary color, regular weight
  [2 CTAs]            Primary button + ghost button
  ```
- Subtle animated element: a slow-moving, blurred gradient blob in `--color-surface`.
  Max `opacity: 0.6`. Never distracting.
- No hero image of a face. Keep it typographic.

### 7.3 About
- Two-column layout: left = text, right = subtle abstract visual (not a headshot unless intentional).
- 3–4 tight paragraphs. No wall of text.
- Highlight: current role, where based, what kind of problems I solve.
- Do NOT list every technology here. That's for Skills.
- Optional: a single quote or principle that guides your work.

### 7.4 Work / Projects
- Card grid, 2 columns on desktop, 1 on mobile.
- Each project card:
  - Project name (semibold)
  - One-sentence description (secondary text)
  - Tech tags (mono, small, surface background)
  - Outcome metric if available (e.g. "92% accuracy", "3× faster inference")
  - Link icon (GitHub / Live / Paper) — only publicly available links
- Cards: white bg, `border: 1px solid var(--color-border)`, `border-radius: 12px`.
- Hover: `box-shadow: 0 4px 24px rgba(0,0,0,0.08)`, `transform: translateY(-2px)`.
- Featured project (top): full-width card with richer content block.
- Max 6–8 projects. Quality over quantity. "View all on GitHub" link at bottom.

**Project categories to represent:**
- Large Language Model / GenAI work
- Computer Vision pipelines
- Classical ML / statistical modeling
- Data engineering / ETL systems
- Research or paper reproductions
- Open-source contributions

### 7.5 Skills & Tooling
- Not a bar chart. Not a percentage.
- Grouped tag cloud by category:
  ```
  Languages       Python · SQL · TypeScript · Bash
  ML / DL         PyTorch · TensorFlow · scikit-learn · HuggingFace
  MLOps           MLflow · W&B · DVC · Docker · Kubernetes
  Data            Pandas · Spark · dbt · Airflow · BigQuery
  Cloud           AWS (SageMaker, S3, Lambda) · GCP · Azure ML
  Tooling         Git · Linux · Jupyter · FastAPI · Streamlit
  ```
- Tags: `--color-surface` bg, `--color-text-secondary`, `--font-mono`, `--text-xs`.
- No hover effects on tags. Static. Clean.

### 7.6 Experience / Timeline
- Vertical timeline, left-aligned.
- Each entry: Company · Role · Dates · 2–3 bullet achievements (not responsibilities).
- Achievements use concrete numbers: "Reduced model latency by 40%", "Shipped to 50K users".
- Keep to last 3–4 roles maximum.
- "Full CV" link at bottom → opens PDF in new tab.

### 7.7 Writing / Research (optional — only include if content exists)
- Simple list of articles, papers, or blog posts.
- Each entry: Title · Publication/Platform · Date · Short description.
- No thumbnails. Typography only. Link to external source.

### 7.8 Contact
- Minimal. No contact form.
- One line of personal copy — not "Let's connect!"
- Email address displayed as plain text.
- Social links: GitHub, LinkedIn, X/Twitter (if active), Google Scholar (if applicable).
- Icons: Lucide or Heroicons, `20px`, `--color-text-secondary`. Hover: `--color-text-primary`.

### 7.9 Footer
- Single row. Copyright left. "Built with Next.js" right (optional).
- Height: `60px`. `--text-xs`. `--color-text-tertiary`.

---

## 8. Animation & Motion

- **Principle:** Motion reveals information. It does not decorate it.
- Page load: fade-in + slight upward translate for hero text (`opacity: 0 → 1`, `y: 16px → 0`).
  Duration: `600ms`, easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Section entry: same fade-up, triggered by Intersection Observer. Stagger children by `80ms`.
- No continuous animations except the hero gradient blob.
- Hover transitions: `200ms ease`.
- Disable all animations when `prefers-reduced-motion: reduce`.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 9. Tech Stack

| Layer        | Choice                   | Reason                              |
|--------------|--------------------------|-------------------------------------|
| Framework    | Next.js 14 (App Router)  | SSG for speed, SEO-ready            |
| Styling      | Tailwind CSS + CSS vars  | Utility-first, token-driven palette |
| Animations   | Framer Motion            | Declarative, performant             |
| Icons        | Lucide React             | Clean, consistent, tree-shakeable   |
| Fonts        | next/font (Inter)        | Zero layout shift                   |
| Deployment   | Vercel                   | Zero config, edge CDN               |
| Analytics    | Vercel Analytics         | Privacy-friendly, no cookie banner  |
| Content      | Local TypeScript files   | No CMS needed for this scale        |

---

## 10. Code Conventions

- TypeScript strict mode. No `any`.
- Named exports only. No default exports (except Next.js page files).
- Component files: PascalCase (`HeroSection.tsx`).
- Utility files: camelCase (`formatDate.ts`).
- CSS: Tailwind classes for layout/spacing. CSS custom properties for design tokens.
- No inline styles unless setting a CSS variable dynamically.
- Keep components under 150 lines. Extract sub-components early.

```
/app
  /page.tsx              ← homepage assembly
  /layout.tsx
/components
  /sections
    HeroSection.tsx
    AboutSection.tsx
    ProjectsSection.tsx
    SkillsSection.tsx
    ExperienceSection.tsx
    ContactSection.tsx
  /ui
    Button.tsx
    ProjectCard.tsx
    Tag.tsx
    Timeline.tsx
    Nav.tsx
    Footer.tsx
/lib
  /data
    projects.ts          ← project data as typed objects
    experience.ts
    skills.ts
  /utils
    cn.ts                ← clsx + twMerge helper
/public
  /cv
    cv.pdf
```

---

## 11. Performance Targets

- Lighthouse score: **>= 95** across all categories.
- LCP: **< 1.5s** (no hero image means easy win).
- CLS: **0** — define all element dimensions explicitly.
- No web fonts from external CDN — use `next/font` only.
- Images: Next.js `<Image>` always. WebP format. Explicit `width` and `height`.
- No JavaScript that isn't essential.
- Bundle audit: `@next/bundle-analyzer` before deploy.

---

## 12. SEO & Metadata

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Muhammad Hussain — AI/ML Engineer & Data Scientist',
  description: 'Building intelligent systems at the intersection of machine learning, data engineering, and product.',
  openGraph: {
    title: 'Muhammad Hussain',
    description: 'AI/ML Engineer & Data Scientist',
    url: 'https://yourdomain.com',
    siteName: 'Muhammad Hussain',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@yourhandle',
  },
};
```

- OG image: 1200×630px, generated with `@vercel/og` or a static PNG.
- Schema.org `Person` JSON-LD block in `<head>`.
- `sitemap.xml` and `robots.txt` generated by Next.js config.
- Canonical URL set on every page.

---

## 13. Accessibility

- Color contrast: WCAG AA minimum everywhere. AA+ for body text.
- All interactive elements: visible focus ring (`outline: 2px solid var(--color-accent); outline-offset: 2px`).
- Images: meaningful `alt` text. Decorative images: `alt=""`.
- Semantic HTML: `<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`.
- Keyboard navigable. Tab order follows visual order.
- `aria-label` on all icon-only buttons.
- `aria-current="page"` on active nav link.

---

## 14. Content Guidelines

### Writing Style
- Short sentences. Active voice.
- No "passionate about" or "results-driven". Say what you did.
- Technical depth over generic claims.
- If you built it, say how and what it does. If you have a metric, use it.

### Project Description Template
```
[Project Name]
[One sentence: what it does and why it matters]
Built with: [3–5 key technologies]
[One outcome metric or notable detail]
```

### About Section Tone
- Avoid: "I'm a passionate ML engineer who loves solving complex problems."
- Prefer: "I design and ship machine learning systems — from raw data pipelines to deployed models."

---

## 15. Do Not Do

- No skill percentage bars.
- No "Download my CV" as the primary hero CTA.
- No auto-playing anything.
- No cookie consent banners (privacy-respecting analytics only).
- No social proof widgets or testimonial carousels.
- No stock photography.
- No more than 2 font weights in a single section.
- No box-shadows larger than `0 4px 24px rgba(0,0,0,0.08)`.
- No text gradients except sparingly on hero name.
- No border-radius above `16px` on cards.
- No library > 50KB imported for a single component.
- NEVER commit `.env` files.

---

## 16. Commands

```bash
npm run dev          # Start dev server — http://localhost:3000
npm run build        # Production build
npm run start        # Serve production build locally
npm run lint         # ESLint + TypeScript check
npm run type-check   # tsc --noEmit
npm run analyze      # Bundle size analysis
```

---

## 17. Deployment Checklist

Before going live:
- [ ] Lighthouse score >= 95 on production build
- [ ] All links tested (no 404s)
- [ ] CV PDF linked and accessible
- [ ] OG image renders correctly (test with opengraph.xyz)
- [ ] Favicon set (32px + 180px apple-touch-icon)
- [ ] Custom domain configured on Vercel
- [ ] Analytics enabled
- [ ] No console errors in production
- [ ] Tested on Safari (iOS), Chrome (Android), Chrome (desktop), Firefox

---

*Last updated: 2026-03-04*
*Owner: Muhammad Hussain*
