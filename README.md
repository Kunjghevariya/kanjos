<div align="center">
  <img width="1200" height="475" alt="KUNJ OS Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# KUNJ OS

KUNJ OS is a cinematic developer portfolio for **Kunj Ghevariya** built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Motion**, **GSAP**, and **React Three Fiber**.

Instead of feeling like a basic portfolio template, the site is designed as an interactive product experience. It combines motion-heavy UI, a 3D hero, project storytelling, developer tooling sections, experimental visuals, and a lightweight AI assistant that can run with Gemini or fall back to local portfolio knowledge.

## Overview

This project presents Kunj Ghevariya as a software developer through a system-inspired interface focused on:

- polished first impression and branding
- responsive UI for desktop and mobile
- interactive project showcase with deep-dive modal views
- strong emphasis on full-stack, backend, AI, and real-time systems
- smooth scrolling, layered motion, and immersive transitions
- developer-focused sections instead of generic portfolio filler

## What The Site Includes

- **Hero section** with animated typography, 3D scene, CTA buttons, and software-developer branding
- **About section** with profile summary and positioning
- **Projects section** with featured work, live links, GitHub links, and modal details
- **Experience section** for education, certifications, and growth timeline
- **Skills section** for core engineering capabilities
- **Toolbox section** for languages, frameworks, databases, cloud tools, and real-time stack
- **Lab section** for experiments, concepts, and R&D-style presentation
- **Contact section** with terminal-inspired interaction and direct contact flow
- **AI assistant widget** with Gemini support and safe local fallback mode

## Highlights

- 3D hero built with `@react-three/fiber` and `@react-three/drei`
- motion system powered by `motion` and `gsap`
- lazy-loaded assistant and deferred 3D chunks for better initial load
- responsive project modal with internal scrolling and background scroll lock
- custom browser branding with `Kunj Ghevariya` title and `KB` favicon
- sound, cursor, and system-style UI details for a richer portfolio feel

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | React 19 |
| Build Tool | Vite 6 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion, GSAP |
| 3D | Three.js, React Three Fiber, Drei |
| Icons | Lucide React |
| Smooth Scrolling | Lenis |
| AI Integration | `@google/genai` |

## Project Structure

```txt
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   ├── sections/
│   │   ├── BootSequence.tsx
│   │   ├── Chatbot.tsx
│   │   ├── Cursor.tsx
│   │   ├── Navbar.tsx
│   │   ├── SoundManager.tsx
│   │   └── SystemBar.tsx
│   ├── lib/
│   │   ├── assistant.ts
│   │   ├── sounds.ts
│   │   └── utils.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── metadata.json
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install Dependencies

```bash
npm install
```

### Run In Development

```bash
npm run dev
```

The Vite dev server runs on:

```txt
http://localhost:3000
```

### Create A Production Build

```bash
npm run build
```

### Preview The Production Build

```bash
npm run preview
```

## Environment Variables

The AI assistant can use Gemini when an API key is available.

Create a local env file such as `.env.local` and add one of these:

```env
GEMINI_API_KEY=your_api_key_here
```

or

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

If no key is present, the assistant still works in local fallback mode using built-in portfolio context.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local Vite dev server on port `3000` |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs TypeScript checking with `tsc --noEmit` |
| `npm run clean` | Removes the `dist/` directory |

## Customization Guide

To adapt this portfolio for new content or branding, start here:

- Update featured projects in [`src/components/sections/Projects.tsx`](src/components/sections/Projects.tsx)
- Update hero messaging in [`src/components/sections/Hero.tsx`](src/components/sections/Hero.tsx)
- Update navigation items in [`src/components/Navbar.tsx`](src/components/Navbar.tsx)
- Update skills and toolbox content in [`src/components/sections/Skills.tsx`](src/components/sections/Skills.tsx) and [`src/components/sections/Toolbox.tsx`](src/components/sections/Toolbox.tsx)
- Update contact details in [`src/components/sections/Contact.tsx`](src/components/sections/Contact.tsx)
- Update browser title and favicon in [`index.html`](index.html) and [`public/favicon.svg`](public/favicon.svg)
- Update global design language in [`src/index.css`](src/index.css)

## Performance Notes

This project includes a few optimizations to keep the experience smoother:

- Vite manual chunk splitting separates React, Motion, GSAP, and Three.js bundles
- heavy 3D code is deferred into separate chunks instead of blocking the first paint
- the chatbot is lazy-loaded and only initialized when needed
- Gemini usage is optional and gracefully falls back to local portfolio answers

## Deployment

You can deploy this project on platforms like **Vercel**, **Netlify**, or any static hosting provider that supports Vite output.

Typical deployment flow:

1. Install dependencies
2. Run `npm run build`
3. Deploy the generated `dist/` folder
4. Configure Gemini environment variables if AI responses should use the live API

## Branding

- **Portfolio identity:** `KUNJ OS`
- **Site title:** `Kunj Ghevariya`
- **Favicon:** custom `KB` SVG logo
- **Design direction:** futuristic, cinematic, interactive developer portfolio

## Author

**Kunj Ghevariya**

- GitHub: [github.com/Kunjghevariya](https://github.com/Kunjghevariya)
- LinkedIn: [linkedin.com/in/kunjghevariya](https://linkedin.com/in/kunjghevariya)

---

Built to showcase software engineering, full-stack systems, AI integration, real-time applications, and interactive frontend work in a more memorable format than a traditional resume-style portfolio.
