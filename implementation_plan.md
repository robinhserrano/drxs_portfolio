# Implementation Plan - Senior Portfolio Migration using Astro + Motion

The goal is to migrate the existing `code.html` single-page portfolio to a modular Astro architecture, enhancing it with "Senior UI/UX" grade animations using the `motion` (Framer Motion) library.

## User Review Required

> [!IMPORTANT]
> **Tailwind CSS Usage**: The source `code.html` is built entirely with Tailwind CSS. To ensure fidelity and focus effort on the *animations* (as requested), I will retain Tailwind CSS for this port. Migrating to Vanilla CSS would consume significant time on layout recreation rather than animation polish.

## Proposed Architecture

I will break the single HTML file into React components to leverage `motion`'s full capabilities (useScroll, useTransform, AnimatePresence).

### Core Components used in `src/pages/index.astro`
- `Layout.astro`: Main shell with fonts (Manrope) and global styles.
- `Hero.jsx`: Landing section with staggered text reveals and floating elements.
- `Ecosystem.jsx`: (Stack) Grid with staggered entry animations and "circuit" background effects.
- `Journey.jsx`: Timeline with scroll-linked filling line and scroll-triggered reveals for items.
- `Projects.jsx`: Horizontal scroll/interaction section for project cards.
- `Contact.jsx`: Footer with form animations.
- `ScrollProgress.jsx`: The floating circular scroll indicator.

## Dependencies
- `astro` (Already installed)
- `@astrojs/react` (Already installed)
- `motion` (New: For animations)
- `@astrojs/tailwind` & `tailwindcss`: For styling (matches source).
- `clsx`, `tailwind-merge`: For clean class management.
- `lucide-react` or `@material-symbols/svg`: The source uses Google Material Symbols. I will likely use `react-icons` or just SVG imports to keep it simple, or stick to the CDN link if performance permits, but a React wrapper is better for Motion.

## Animation Strategy (The "Twist")

1.  **Hero**:
    *   Text splitting (words/headers) sliding up with opacity.
    *   Background gradients moving slowly or reacting to mouse position.
2.  **Ecosystem**:
    *   Cards "pop" in sequence.
    *   Hover effects: 3D tilt or significant scale/shadow bloom.
    *   Background circuit lines: Draw themselves using SVG path length animation (`initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}`).
3.  **Journey**:
    *   **Scroll-linked Timeline**: The center line (or side line) fills up exactly as the user scrolls past it.
    *   Journey cards slide in from sides as they enter the viewport.
4.  **Projects**:
    *   Replace the CSS marquee with a draggable/scrollable `motion` container or a smoother infinite loop that pauses on hover.
5.  **Global**:
    *   Smooth scroll handling.
    *   Page transition (optional, but good for "Senior" feel).

## Verification Plan

### Automated Tests
- `npx astro check` to verify types.
- `npm run build` to ensure production build works.

### Manual Verification
- Verify high FPS animations.
- Check responsiveness (Mobile vs Desktop).
- Confirm all images load.
