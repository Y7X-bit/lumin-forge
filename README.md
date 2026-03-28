# Lumin Forge

[![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite&logoColor=fff)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-0F172A?logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)

Lumin Forge is a cinematic React experience built as a digital identity system: dark interface language, red-accent signal design, kinetic typography, and layered visual effects tuned for immersion.

## Overview

The project combines real-time interaction, motion systems, and modular section architecture to deliver a single-page narrative interface. It is designed as a high-signal portfolio/identity surface rather than a generic landing page.

## Feature Set

- Animated hero and section transitions using `framer-motion` and `gsap`
- Modular React component architecture with domain-focused sections
- Smooth scroll and velocity-driven marquee systems
- Interactive terminal/control panel patterns
- Performance-lite mode for constrained devices
- Custom cursor and visual overlays (noise, gradient, glitch)
- Strong visual system around black/red chroma language

## Typography

Local custom fonts are integrated with `@font-face` in [`src/index.css`](./src/index.css):

- `TerminaTest` (Regular, Medium, Bold, Heavy) for primary UI voice
- `Press Start 2P` + `VT323` for retro/ascii modes

Tailwind font families are mapped in [`tailwind.config.js`](./tailwind.config.js) so display and sans stacks consistently prefer local `TerminaTest`.

## Stack

- React 18 + TypeScript
- Vite 7
- Tailwind CSS + PostCSS
- Framer Motion + GSAP
- Three.js ecosystem libraries (`@react-three/*`, `ogl`, `matter-js`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Preview

### Demo Video

`LuminForge.mp4` is tracked via Git LFS for repository health.

### Screenshots / Media

- Footer visual asset: [`assets/footer.png`](./assets/footer.png)
- Hero image asset: [`src/assets/main-hero.png`](./src/assets/main-hero.png)

## Deployment

This project is configured for Vercel deployment with production aliasing aligned to the project name (`lumin-forge`).
