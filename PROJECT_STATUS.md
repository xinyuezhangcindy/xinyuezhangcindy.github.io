# Cindy Zhang — Portfolio Site · Project Status

> Last updated: April 2026
> Repo: `xinyuezhangcindy/xinyuezhangcindy.github.io`
> Live URL (once pushed): `https://xinyuezhangcindy.github.io`

---

## 🎯 Overall Goal

A personal portfolio website that captures **two sides of Cindy** — the professional consultant/researcher, and the adventurous global explorer — in a design that feels **fun but tasteful** (Notion-inspired: clean, minimal, with personality). Hosted free on GitHub Pages, auto-deploys on every push to `main`. Maintainable by a non-developer: all content lives in simple TypeScript data files, no touching component code needed.

---

## 🎨 Design Style

- **Vibe:** Notion-meets-playground. Clean whitespace, readable typography, pops of vibrant color. Not childish, not corporate — somewhere in between.
- **Landing page:** Full-screen aurora gradient blobs (purple, cyan, pink, amber) with a single punchy hero line. Click anywhere triggers an animated dialog.
- **Typography:** DM Serif Display (headings) + Inter (body) via `next/font/google`
- **Color palette:**
  - Background: `#FAFAF8` (warm off-white)
  - Accent: `#E8603C` (coral-orange)
  - Muted: `#8C8C8C`
  - Border: `#E0DDD8`
- **Board colors (gradient pairs):**
  | Group | From | To |
  |-------|------|----|
  | Start | `#F59E0B` | `#FCD34D` |
  | China | `#E05D44` | `#F28B74` |
  | US | `#7C3AED` | `#A78BFA` |
  | Cities | `#2563EB` | `#60A5FA` |
  | World | `#059669` | `#34D399` |
  | End | `#EC4899` | `#8B5CF6` |
- **Illustrations:** SVGs generated via [Quiver AI](https://quiver.ai) (API key: `sk_live_UWGfapXWE6JJnP5gr5GCd6`)

---

## 🏗️ Architecture

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16.2.1 with App Router |
| Rendering | `output: 'export'` — fully static, GitHub Pages compatible |
| Styling | Tailwind v4 with `@theme inline` in `globals.css` (no `tailwind.config.ts`) |
| React | v19, client components use `"use client"` |
| Fonts | `next/font/google` — DM Serif Display + Inter |
| Deploy | GitHub Actions → `out/` folder → `gh-pages` branch |
| Images | `images: { unoptimized: true }` in `next.config.ts` |

### Site Structure
```
/                  ← Full-screen aurora landing page (click-to-enter)
/about             ← Traditional About page (bio, links, resume)
/journey           ← Interactive snake-path Journey board (3×4 grid)
```

### Key Files
```
app/
  page.tsx                    ← Landing page (aurora blobs, hero text, dialog trigger)
  about/page.tsx              ← About page
  journey/page.tsx            ← Journey board page
  globals.css                 ← Tailwind v4 theme + .journey-cell / .journey-popup styles

components/
  landing/LandingDialog.tsx   ← Typing dialog + two path cards (with Quiver SVGs)
  layout/SiteHeader.tsx       ← Nav (hidden on landing page)
  layout/SiteFooter.tsx       ← Footer (hidden on landing page)
  about/HeroSection.tsx       ← Name + tagline
  about/BioBlock.tsx          ← Bio paragraph
  about/LinksRow.tsx          ← GitHub, LinkedIn, Email, Resume links
  about/ResumeModal.tsx       ← Resume request modal (EmailJS stub)
  board/MonopolyBoard.tsx     ← 3×4 snake-path board wrapper + row/arrow layout
  board/JourneyCell.tsx       ← Individual board cell (gradient card + SVG sticker)

data/
  board.ts                    ← ⭐ EDIT HERE to update board content/SVG paths

config/
  site.ts                     ← ⭐ EDIT HERE to update personal info (email, links, resume)

public/
  svgs/                       ← Quiver AI-generated SVG illustrations
  files/resume.pdf            ← Drop resume PDF here
  board-illustration.png      ← Reference illustration (not used on site)
```

### Content Editing (non-developer friendly)
- **Personal info** (email, GitHub, LinkedIn, resume URL) → `config/site.ts`
- **Board cell content** → `data/board.ts`, edit the `content` field of any cell
- **Board cell SVG icons** → `data/board.ts`, set `svgPath: "/svgs/filename.svg"`
- **About page copy** → `components/about/HeroSection.tsx` and `BioBlock.tsx`

---

## ✅ Done

### Infrastructure
- [x] Next.js 16 project with App Router, TypeScript, Tailwind v4
- [x] `output: 'export'` for static GitHub Pages hosting
- [x] GitHub Actions deploy workflow (`.github/workflows/deploy.yml`)
- [x] Custom domain ready: `xinyuezhangcindy.github.io`
- [x] DM Serif Display + Inter fonts configured

### Landing Page (`/`)
- [x] Full-screen aurora gradient blobs with float animations
- [x] Hero: **"Cindy's Playground."** with gradient "Playground" text
- [x] Pulsing "Click anywhere to enter" hint
- [x] Click → smooth typing dialog animation
- [x] Dialog types: *"Hi! So excited to meet you. Which version of me do you want to explore first?"*
- [x] Two path cards with Quiver AI illustrations:
  - 💼 **The Professional** → `/about`
  - 🌍 **The Explorer** → `/journey`
- [x] Card click → page transition animation

### About Page (`/about`)
- [x] Hero section (name + tagline)
- [x] Bio block
- [x] Links row: GitHub, LinkedIn, Email (mailto), Resume
- [x] Resume modal with email collection (EmailJS stub — see To Do)

### Journey Board (`/journey`)
- [x] 3×4 snake-path grid layout (positions 1–12)
- [x] Vibrant gradient cards per group (China, US, Cities, World, etc.)
- [x] Arrow connectors showing snake direction (left/right edges)
- [x] Hover popup with cell content
- [x] Card lift + shadow animation on hover
- [x] SVG sticker display (white rounded container within gradient card)
- [x] Quiver AI illustrations wired up for 10/12 cells

### Navigation
- [x] Header + footer hidden on landing page
- [x] Nav: About → `/about`, Journey → `/journey`

### Quiver AI Integration
- [x] API tested and working: `POST https://api.quiver.ai/v1/svgs/generations`
- [x] Model: `arrow-preview`
- [x] SVGs generated and saved to `public/svgs/`:
  - `professional.svg` — used in dialog card
  - `explorer.svg` — used in dialog card
  - `cell-start.svg`, `cell-shenzhen.svg`, `cell-beijing.svg`
  - `cell-leaving.svg`, `cell-claremont.svg`
  - `cell-newyork.svg`, `cell-sf.svg`, `cell-chicago.svg`
  - `cell-world.svg`

---

## 📋 To Do

### High Priority

- [ ] **Fill in board content** — open `data/board.ts` and replace every `"[to be filled]"` with real text for each of the 12 journey stops
- [ ] **Fill in About page copy** — update `HeroSection.tsx` tagline and `BioBlock.tsx` paragraph with real bio text
- [ ] **Add resume PDF** — drop `resume.pdf` into `public/files/`

### Missing Quiver SVGs (3 remaining)
Generate these on [quiver.ai](https://quiver.ai) and save to `public/svgs/`, then uncomment the `svgPath` line in `data/board.ts`:

- [ ] `cell-sparkathon.svg` — lightning bolt / hackathon energy, electric purple + yellow *(previous generation was corrupted)*
- [ ] `cell-writing.svg` — open notebook + pen + ink swirls, warm amber
- [ ] `cell-next.svg` — shining star + sparkles + upward arrow, pink + purple

### Nice-to-Have Enhancements
- [ ] **Activate EmailJS** in `ResumeModal.tsx` — add your EmailJS service ID, template ID, and public key (instructions are in the comments of that file)
- [ ] **Landing page Quiver decorations** — add small SVG illustrations as floating accents on the aurora landing page background (complementing the CSS blobs)
- [ ] **Board cell "writing" content** — once bio content is filled in, board becomes fully live
- [ ] **Mobile polish** — test on iPhone; board cells may need font-size tweaks on very small screens
- [ ] **OG image / meta tags** — add social sharing preview image for the site

### Future Ideas
- [ ] **Board animations** — path-drawing animation that traces the snake route on first load
- [ ] **Photo integration** — small photos on hover popups for key board cells
- [ ] **Writing page** — a `/writing` route if the writing chapter grows into its own section
- [ ] **Dark mode** — CSS variable swap for the `--background` / `--foreground` tokens

---

## 🔑 Credentials & Keys

| Item | Value / Location |
|------|-----------------|
| GitHub repo | `xinyuezhangcindy/xinyuezhangcindy.github.io` |
| Email (site) | `xzhang25@cmc.edu` |
| LinkedIn | `linkedin.com/in/xyz25` |
| Quiver AI API key | `sk_live_UWGfapXWE6JJnP5gr5GCd6` |
| Quiver AI endpoint | `POST https://api.quiver.ai/v1/svgs/generations` |
| Quiver AI model | `arrow-preview` |
| EmailJS | *(not yet set up — credentials needed)* |

---

## 🚀 How to Deploy

```bash
# Make changes to content files
# Then push to GitHub — Actions auto-deploys

git add -A
git commit -m "your message"
git push
```

GitHub Actions builds the site and deploys to `https://xinyuezhangcindy.github.io` within ~2 minutes.

---

*Built with Next.js 16, Tailwind v4, React 19, and Quiver AI illustrations.*
