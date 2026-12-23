
<div align="center">

# 3D Personal Portfolio

**A responsive, single-page developer portfolio built with semantic HTML5, CSS Grid/Flexbox, and pure CSS + vanilla JavaScript 3D effects — no frameworks, no build tools, no dependencies.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=GitHub%20Pages&logoColor=white)](https://pages.github.com/)

[![Live Demo](https://img.shields.io/badge/Live_Demo-ff7a59?style=for-the-badge)](https://pradheepa73.github.io/Interncircle-01-Portfolio/)
[![License](https://img.shields.io/badge/License-MIT-7ee0c1?style=for-the-badge)](LICENSE)
[![Accessibility](https://img.shields.io/badge/WCAG-AA_Compliant-7ee0c1?style=for-the-badge)](https://www.w3.org/WAI/WCAG2AA-Conformance)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Design Decisions](#design-decisions)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [Browser Support](#browser-support)
- [Roadmap](#roadmap)
- [Author](#author)
- [License](#license)

---

## Overview

This project is a **personal developer portfolio** built as part of the **InternCircle Fullstack Web Development internship — Project 01**.

The goal was to demonstrate strong fundamentals in:

- **Semantic HTML5** — proper landmark elements, heading hierarchy, and ARIA where needed
- **Modern CSS** — Grid, Flexbox, custom properties, 3D transforms, and `@keyframes`
- **Vanilla JavaScript** — pointer events, `IntersectionObserver`, `matchMedia`, and scroll-linked animations
- **Responsive design** — tested from 360px phones to 1280px desktops
- **Accessibility** — keyboard navigation, `prefers-reduced-motion`, and WCAG AA contrast

Every animation is progressive enhancement. If JavaScript fails to load or the user prefers reduced motion, the page remains **fully functional and readable**.

---

## Live Demo

> **https://pradheepa73.github.io/Interncircle-01-Portfolio/**

Hosted on **GitHub Pages** — no build step, no environment variables, no API keys.

---

## Features

<table>
<tr>
<td width="50%">

### Visual Design
- Dark editorial theme with coral + mint accents
- Display serif typography (Fraunces) paired with monospace labels (JetBrains Mono)
- Numbered sections with animated hover states
- 3D extruded headings via layered `text-shadow`
- Grain + radial gradient background depth

</td>
<td width="50%">

### 3D Effects
- **3D flip project cards** — hover/tap to reveal tech stack + CTA
- **CSS-only 3D tunnel** in the contact section
- **Floating cubes, pyramid, rings, and orbs** in the hero
- **Spinning central cube** with six labelled faces
- **Perspective floor grid** with continuous pan animation
- **Pointer parallax** across the hero scene

</td>
</tr>
<tr>
<td width="50%">

### Interactions
- Sticky blurred navigation bar
- Scroll progress indicator (top of viewport)
- Scroll-triggered 3D section reveals (`IntersectionObserver`)
- Scroll-linked hero receding motion
- Twinkling star field (70 procedurally generated stars)
- Touch-friendly card flip on mobile

</td>
<td width="50%">

### Accessibility
- Semantic HTML5 landmarks
- Visible `:focus-visible` outlines
- `aria-label` on interactive elements
- `prefers-reduced-motion` disables all animation
- WCAG AA contrast (>= 4.5:1)
- Touch targets >= 44px

</td>
</tr>
</table>

---

## Tech Stack

| Layer | Technology | Notes |
| :---: | :--- | :--- |
| **Markup** | HTML5 (semantic) | `header`, `nav`, `main`, `section`, `footer` |
| **Styling** | CSS3 | Custom properties, Grid, Flexbox, 3D transforms, `@keyframes` |
| **Scripting** | Vanilla JavaScript (ES2020) | `IntersectionObserver`, `matchMedia`, pointer events |
| **Fonts** | Google Fonts | Fraunces, Inter, JetBrains Mono |
| **Hosting** | GitHub Pages | Static site, zero-config deploy |

**Zero dependencies.** No frameworks, no npm, no bundler.

---

## Project Structure

```text
Interncircle-01-portfolio/
|
|-- index.html          # Semantic page structure
|-- style.css           # Design system + 3D effects + responsive rules
|-- app.js              # Pointer parallax, star field, scroll progress, reveals
|-- README.md           # This file
`-- LICENSE             # MIT License
```

---

## Getting Started

### Prerequisites

- A modern browser (Chrome, Firefox, Edge, Safari)
- A code editor (VS Code recommended)

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/pradheepa73/Interncircle-01-Portfolio.git
cd Interncircle-01-Portfolio

# 2. Open in browser — no build step required
# Option A: double-click index.html
# Option B: use VS Code Live Server extension
```

**Using Live Server (recommended for editing):**

1. Open the folder in VS Code
2. Install the **Live Server** extension
3. Right-click `index.html` -> **Open with Live Server**
4. Page auto-refreshes on save

---

## Design Decisions

### 1. 3D project cards with `preserve-3d`

The project cards are true 3D flip cards — not a CSS hack:

```css
.project__inner {
  transform-style: preserve-3d;
  transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.project:hover .project__inner {
  transform: rotateY(180deg);
}

.project__face {
  backface-visibility: hidden;
}
```

On **desktop**, the flip triggers on hover. On **touch devices**, JavaScript toggles a `.is-flipped` class on tap.

### 2. CSS-only 3D tunnel

The contact section contains 8 rings animated with staggered `@keyframes`, using a custom property `--i` to offset `animation-delay` and create the tunnel effect with **zero JavaScript**.

### 3. Progressive enhancement

All animation is wrapped in `@media (prefers-reduced-motion: reduce)` guards. Users who opt out of motion get static cards, static shapes, and fully readable content.

### 4. Performance-first

- No external JS libraries (framework cost = 0 KB)
- Fonts loaded with `preconnect` + `display=swap`
- Star field generated once on load
- Scroll listeners marked `{ passive: true }`
- `will-change` used sparingly

---

## Accessibility

This project follows **WCAG 2.1 Level AA** guidelines:

| Criterion | Implementation |
| :--- | :--- |
| Semantic landmarks | `header`, `nav`, `main`, `section`, `footer` |
| Keyboard navigation | All interactive elements reachable via `Tab` |
| Visible focus | `:focus-visible` outlines in coral (`#ff7a59`) |
| Motion preferences | `prefers-reduced-motion` disables all animation |
| Color contrast | All text >= 4.5:1 on dark background |
| ARIA labels | `aria-label` on nav, project links, buttons |
| Touch targets | All buttons >= 44px x 44px |

**Verified with:**
- WebAIM Contrast Checker
- Manual keyboard walkthrough
- macOS / Windows screen reader spot checks

---

## Performance

- **Total page weight** (excluding fonts): ~15 KB
- **JavaScript**: ~2 KB (unminified)
- **CSS**: ~10 KB (unminified)
- **No external requests** except Google Fonts

**Lighthouse targets** (verify on your own deploy):

```text
Performance   ████████░░  90+
Accessibility ██████████  100
Best Practices █████████░  95+
SEO           ██████████  100
```

---

## Browser Support

| Browser | Version | Status |
| :--- | :---: | :---: |
| Chrome | 90+ | Tested |
| Firefox | 88+ | Tested |
| Safari | 14+ | Tested |
| Edge | 90+ | Tested |
| Mobile Safari (iOS) | 14+ | Tested |
| Chrome Mobile (Android) | 90+ | Tested |

**Graceful degradation:** Older browsers without `preserve-3d` or `IntersectionObserver` still see a fully readable page — animations simply do not run.

---

## Roadmap

- [x] Semantic HTML5 structure
- [x] Responsive layout (360px – 1280px+)
- [x] 3D flip project cards
- [x] CSS-only 3D tunnel
- [x] Pointer parallax & scroll-linked motion
- [x] `prefers-reduced-motion` support
- [x] GitHub Pages deployment
- [ ] Replace placeholder content with real bio & projects
- [ ] Add a blog / writing section
- [ ] Add a lightweight contact form

---

## Author

**Pradheepa M**  
B.Sc. Computer Science with Cybersecurity  
InternCircle Fullstack Web Development — Project 01

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pradheepa-m-051728372)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/pradheepa73)
[![Email](https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:pradheepa378@gmail.com)

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**If you found this helpful, consider giving it a star!**

</div>
```
