---
name: paybox-design
description: Design system skill for paybox. Activate when building UI components, pages, or any visual elements. Provides exact color tokens, typography scale, spacing grid, component patterns, and craft rules. Read references/DESIGN.md before writing any CSS or JSX. Includes ultra-mode visual journey: read references/ANIMATIONS.md, references/LAYOUT.md, references/COMPONENTS.md, and references/INTERACTIONS.md for full motion and layout details.
---

# paybox Design System

You are building UI for **paybox**. Dark-themed, neutral palette, monospace typography (sons), compact density on a 4px grid, expressive motion.

## Visual Reference

**IMPORTANT**: Study ALL screenshots below before writing any UI. Match colors, typography, spacing, layout, and motion exactly as shown.

### Homepage

![paybox Homepage](screenshots/homepage.png)

### Scroll Journey (Cinematic Visual States)

> These screenshots capture the website at different scroll depths. The design changes dramatically as you scroll — each frame shows a different cinematic state. Replicate these exact visual transitions.

#### 0% — Hero / Above the fold

![Scroll 0%](screens/scroll/scroll-000.png)

#### 17% — Mid-page at 17% scroll

![Scroll 17%](screens/scroll/scroll-017.png)

#### 33% — Mid-page at 33% scroll

![Scroll 33%](screens/scroll/scroll-033.png)

#### 50% — Mid-page at 50% scroll

![Scroll 50%](screens/scroll/scroll-050.png)

#### 67% — Mid-page at 67% scroll

![Scroll 67%](screens/scroll/scroll-067.png)

#### 83% — Mid-page at 83% scroll

![Scroll 83%](screens/scroll/scroll-083.png)

#### 100% — Footer / End of page

![Scroll 100%](screens/scroll/scroll-100.png)

### Video Backgrounds (First Frames)

![Video 1 (content)](screens/scroll/video-1-frame.png)

![Video 2 (background)](screens/scroll/video-2-frame.png)

![Video 3 (content)](screens/scroll/video-3-frame.png)

![Video 4 (content)](screens/scroll/video-4-frame.png)

> Read `references/DESIGN.md` for full token details. Read `references/ANIMATIONS.md` for motion specs. Read `references/LAYOUT.md` for layout structure. Read `references/COMPONENTS.md` for component patterns.

## Ultra Reference Files

This package includes extended documentation. **Read these files before implementing:**

| File | Contents |
|------|----------|
| `references/DESIGN.md` | Full design system tokens, colors, typography, spacing |
| `references/VISUAL_GUIDE.md` | **START HERE** — Master visual guide with all screenshots embedded |
| `references/ANIMATIONS.md` | CSS keyframes, scroll triggers, motion library stack, video specs |
| `references/LAYOUT.md` | Flex/grid containers, page structure, spacing relationships |
| `references/COMPONENTS.md` | DOM component patterns, HTML structure, class fingerprints |
| `references/INTERACTIONS.md` | Hover/focus states with before/after style diffs |
| `screens/scroll/` | 7 scroll journey screenshots showing cinematic states |

### Animation Stack Detected

- **Web Animations API (1 active)** — animation

## Design Philosophy

- **Layered depth** — use shadow tokens to create a sense of physical layering. Each elevation level has a specific shadow.
- **Gradient accents** — gradients are used thoughtfully for emphasis, not decoration.
- **Single typeface** — sons carries all text. Hierarchy comes from size, weight, and color — never font mixing.
- **compact density** — 4px base grid. Every dimension is a multiple of 4.
- **neutral palette** — the color temperature runs neutral, matching the monospace typography.
- **Expressive motion** — animations are an integral part of the experience. Use spring physics and layout animations.

## Color System

### Core Palette

| Role | Token | Hex | Use |
|------|-------|-----|-----|
| Background | `--background` | `#141414` | Page/app background |
| Surface | `--surface` | `#15242d` | Cards, panels, modals |
| Text Primary | `--text-primary` | `#ffffff` | Headings, body text |
| Text Muted | `--text-muted` | `#757575` | Captions, placeholders |
| Border | `--border` | `#2e2e2e` | Dividers, card borders |

### Status Colors

| Status | Hex | Use |
|--------|-----|-----|
| Success | `#1c4c11` | Confirmations, positive trends |
| Warning | `#452e00` | Caution states, pending items |
| Danger | `#d97757` | Errors, destructive actions |

### Extended Palette

- `#021542`
- **color-black:** `#000000` — Deep background layer or shadow color
- `#362411`
- **tp-monitor-foreground-color:** `#9d9690`
- `#f2f3f1` — Light surface or highlight color
- **tp-button-foreground-color:** `#d7d7d7`
- **tp-container-background-color:** `#1f1f1f`
- **tp-button-background-color-active:** `#4b4b4b`

### CSS Variable Tokens

```css
--background: #fff;
--foreground: #141414;
--muted: #6f6a64;
--tp-base-background-color: #141414f5;
--tp-button-background-color: #2e2e2e;
--tp-button-background-color-active: #474747;
--tp-button-background-color-focus: #3b3b3b;
--tp-button-background-color-hover: #3d3d3d;
--tp-button-foreground-color: #d9d9d9;
--tp-container-background-color: #1f1f1fcc;
--tp-container-background-color-active: #2b2b2bcc;
--tp-container-background-color-focus: #242424cc;
--tp-container-background-color-hover: #292929cc;
--tp-container-foreground-color: #b3b3b3;
--tp-groove-foreground-color: #333;
--tp-input-background-color: #242424;
--tp-input-background-color-active: #333;
--tp-input-background-color-focus: #2b2b2b;
--tp-input-background-color-hover: #2e2e2e;
--tp-input-foreground-color: #e6e6e6;
```

## Typography

### Font Stack

- **sons** — Heading 1, Heading 2, Heading 3
- **SFMono-Regular** — Body, Caption, Code

### Font Sources

```css
@font-face {
  font-family: "sons";
  src: url("fonts/sons-Regular.woff2") format("woff2");
  font-weight: 400;
}
@font-face {
  font-family: "sohneSchmal";
  src: url("fonts/sohneSchmal-500.woff2") format("woff2");
  font-weight: 500;
}
@font-face {
  font-family: "sohneMono";
  src: url("fonts/sohneMono-Regular.woff2") format("woff2");
  font-weight: 400;
}
```

### Type Scale

| Role | Family | Size | Weight |
|------|--------|------|--------|
| Heading 1 | sons | clamp(48px,3.333vw,64px) | 700 |
| Heading 2 | sons | 42px | 700 |
| Heading 3 | sons | 36px | 700 |
| Body | SFMono-Regular | 18px | 400 |
| Caption | SFMono-Regular | clamp(1.0625rem,1.25vw,1.5rem) | 400 |
| Code | SFMono-Regular | 14px | 400 |

### Typography Rules

- All text uses **sons** — never add another font family
- Max 3-4 font sizes per screen
- Headings: weight 600-700, body: weight 400
- Use color and opacity for text hierarchy, not additional font sizes
- Line height: 1.5 for body, 1.2 for headings

## Spacing & Layout

### Base Grid: 4px

Every dimension (margin, padding, gap, width, height) must be a multiple of **4px**.

### Spacing Scale

`2, 4, 6, 8, 12, 14, 16, 18, 20, 24, 28, 32` px

### Spacing as Meaning

| Spacing | Use |
|---------|-----|
| 4-8px | Tight: related items (icon + label, avatar + name) |
| 12-16px | Medium: between groups within a section |
| 24-32px | Wide: between distinct sections |
| 48px+ | Vast: major page section breaks |

### Border Radius

Scale: `.25rem, 2px, 2.008px, 4px, 5px, 5.333px, 6px, 8px, 10px, 12px, 16px, 21.333px, 24px, 50px, 999px, inherit`
Default: `10px`

### Container

Max-width: `1023px`, centered with auto margins.

### Breakpoints

| Name | Value |
|------|-------|
| sm | 40rem |
| md | 48rem |
| lg | 64rem |
| xl | 74.999rem |
| xl | 80rem |
| 2xl | 96rem |
| sm | 639px |
| lg | 1023px |
| 2xl | 1400px |
| 2xl | 1800px |
| 2xl | 1920px |

Mobile-first: design for small screens, layer on responsive overrides.

## Component Patterns

### Card

```css
.card {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 16px;
  box-shadow: inset 0 1px 0 rgb(255 255 255/var(--glass-rim-top)),inset 1px 0 0 rgb(255 255 255/var(--glass-rim-side)),inset 0-1px 0 rgb(20 20 20/var(--glass-rim-bottom)),0 1px 3px rgb(20 20 20/var(--glass-shadow-opacity));
}
```

```html
<div class="card">
  <h3>Card Title</h3>
  <p>Card content goes here.</p>
</div>
```

### Button

```css
/* Primary */
.btn-primary {
  background: #444444;
  color: #ffffff;
  border-radius: 10px;
  padding: 8px 16px;
  font-weight: 500;
  transition: opacity 150ms ease;
}
.btn-primary:hover { opacity: 0.9; }

/* Ghost */
.btn-ghost {
  background: transparent;
  border: 1px solid #2e2e2e;
  color: #ffffff;
  border-radius: 10px;
  padding: 8px 16px;
}
```

```html
<button class="btn-primary">Get Started</button>
<button class="btn-ghost">Learn More</button>
```

### Input

```css
.input {
  background: #141414;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 8px 12px;
  color: #ffffff;
  font-size: 14px;
}
.input:focus { border-color: var(--accent); outline: none; }
```

```html
<input class="input" type="text" placeholder="Search..." />
```

### Badge / Chip

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  background: #15242d;
  color: #757575;
}
```

```html
<span class="badge">New</span>
<span class="badge">Beta</span>
```

### Modal / Dialog

```css
.modal-backdrop { background: rgba(0, 0, 0, 0.6); }
.modal {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: inherit;
  padding: 24px;
  max-width: 480px;
  width: 90vw;
  box-shadow: inset 0 1px 0 rgb(255 255 255/var(--glass-rim-top)),inset 1px 0 0 rgb(255 255 255/var(--glass-rim-side)),inset 0-1px 0 rgb(20 20 20/var(--glass-rim-bottom)),0 1px 3px rgb(20 20 20/var(--glass-shadow-opacity));
}
```

```html
<div class="modal-backdrop">
  <div class="modal">
    <h2>Dialog Title</h2>
    <p>Dialog content.</p>
    <button class="btn-primary">Confirm</button>
    <button class="btn-ghost">Cancel</button>
  </div>
</div>
```

### Table

```css
.table { width: 100%; border-collapse: collapse; }
.table th {
  text-align: left;
  padding: 8px 12px;
  font-weight: 500;
  font-size: 12px;
  color: #757575;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #2e2e2e;
}
.table td {
  padding: 12px;
  border-bottom: 1px solid #2e2e2e;
}
```

```html
<table class="table">
  <thead><tr><th>Name</th><th>Status</th><th>Date</th></tr></thead>
  <tbody>
    <tr><td>Item One</td><td>Active</td><td>Jan 1</td></tr>
    <tr><td>Item Two</td><td>Pending</td><td>Jan 2</td></tr>
  </tbody>
</table>
```

### Navigation

```css
.nav {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid #2e2e2e;
}
.nav-link {
  color: #757575;
  padding: 8px 12px;
  border-radius: 10px;
  transition: color 150ms;
}
.nav-link:hover { color: #ffffff; }
```

```html
<nav class="nav">
  <a href="/" class="nav-link active">Home</a>
  <a href="/about" class="nav-link">About</a>
  <a href="/pricing" class="nav-link">Pricing</a>
  <button class="btn-primary" style="margin-left: auto">Get Started</button>
</nav>
```

### Extracted Components

These components were found in the codebase:

**Button** (`html`)

**Card** (`html`)
- Variants: `gap)]`, `x)]`, `y)]`

## Page Structure

The following page sections were detected:

- **Navigation** — Top navigation bar (1 items)
- **Hero** — Hero/banner section with headline and CTAs
- **Footer** — Page footer with links and info (5 items)
- **Cards** — Grid of 6 card elements (6 items)

When building pages, follow this section order and structure.

## Animation & Motion

This project uses **expressive motion**. Animations are part of the design language.

### CSS Animations

- `media-controls-enter`
- `caret-blink`
- `preloader-pulse`
- `swiper-preloader-spin`
- `every-app-cube-grid-module__Kbd6RG__cube-center-pulse`

### Motion Tokens

- **Duration scale:** `.2s`, `.3s`, `.45s`, `.5s`, `400ms`
- **Easing functions:** `cubic-bezier(.22,1,.36,1)`, `cubic-bezier(.65,0,.35,1)`, `ease-out`, `ease`
- **Animated properties:** `opacity`, `transform`

### Motion Guidelines

- **Duration:** Use values from the duration scale above. Short (.2s) for micro-interactions, long (400ms) for page transitions
- **Easing:** Use `cubic-bezier(.22,1,.36,1)` as the default easing curve
- **Direction:** Elements enter from bottom/right, exit to top/left
- **Reduced motion:** Always respect `prefers-reduced-motion` — disable animations when set

## Depth & Elevation

### Shadow Tokens

- Raised (cards, buttons): `inset 0 1px 0 rgb(255 255 255/var(--glass-rim-top)),inset 1px 0 0 rgb(255 255 255/var(--glass-rim-side)),inset 0-1px 0 rgb(20 20 20/var(--glass-rim-bottom)),0 1px 3px rgb(20 20 20/var(--glass-shadow-opacity))`

### Z-Index Scale

`0, 1, 2, 5, 10, 20, 30, 40, 50, 100, 1000`

Use these exact values — never invent z-index values.

## Anti-Patterns (Never Do)

- **No blur effects** — no backdrop-blur, no filter: blur()
- **No zebra striping** — tables and lists use borders for separation
- **No invented colors** — every hex value must come from the palette above
- **No arbitrary spacing** — every dimension is a multiple of 4px
- **No extra fonts** — only sons and SFMono-Regular are allowed
- **No arbitrary border-radius** — use the scale: .25rem, 2px, 2.008px, 4px, 5px, 5.333px, 6px, 8px, 10px, 12px
- **No opacity for disabled states** — use muted colors instead

## Workflow

1. **Read** `references/DESIGN.md` before writing any UI code
2. **Pick colors** from the Color System section — never invent new ones
3. **Set typography** — sons, SFMono-Regular only, using the type scale
4. **Build layout** on the 4px grid — check every margin, padding, gap
5. **Match components** to patterns above before creating new ones
6. **Apply elevation** — use shadow tokens
7. **Validate** — every value traces back to a design token. No magic numbers.

## Brand Spec

- **Favicon:** `/favicon.png`
- **Site URL:** `https://paybox.sh/`
- **Brand typeface:** sons

## Quick Reference

```
Background:     #141414
Surface:        #15242d
Text:           #ffffff / #757575
Accent:         (not extracted)
Border:         #2e2e2e
Font:           sons
Spacing:        4px grid
Radius:         10px
Components:     9 detected
```

## When to Trigger

Activate this skill when:
- Creating new components, pages, or visual elements for paybox
- Writing CSS, Tailwind classes, styled-components, or inline styles
- Building page layouts, templates, or responsive designs
- Reviewing UI code for design consistency
- The user mentions "paybox" design, style, UI, or theme
- Generating mockups, wireframes, or visual prototypes

---

# Full Reference Files

> Every output file is embedded below. Claude has full design system context from /skills alone.

## Design System Tokens (DESIGN.md)

# paybox DESIGN.md

> Auto-generated design system — reverse-engineered via static analysis by skillui.
> Frameworks: None detected
> Colors: 20 · Fonts: 2 · Components: 9
> Icon library: not detected · State: not detected
> Primary theme: dark · Dark mode toggle: no · Motion: expressive

## Visual Reference

**Match this design exactly** — study colors, fonts, spacing, and component shapes before writing any UI code.

![paybox Homepage](../screenshots/homepage.png)

---

## 1. Visual Theme & Atmosphere

This is a **dark-themed** interface with a neutral tone. Depth is expressed through layered shadows and subtle surface color variation. Typography uses **sons** throughout — a technical, developer-focused choice that maintains consistency. Spacing follows a **4px base grid** (compact density), with scale: 2, 4, 6, 8, 12, 14, 16, 18px. Motion is expressive — spring physics, layout animations, and staggered reveals are part of the visual language.

---

## 2. Color Palette & Roles

| Token | Hex | Role | Use |
|---|---|---|---|
| foreground | `#141414` | background | Page background, darkest surface |
| surface | `#15242d` | surface | Card and panel backgrounds |
| theme-color | `#ffffff` | text-primary | Headings and body text |
| text-muted | `#757575` | text-muted | Captions, placeholders, secondary info |
| tp-button-background-color | `#2e2e2e` | border | Dividers, card borders, outlines |
| danger | `#d97757` | danger | Error states, destructive actions |
| success | `#1c4c11` | success | Success states, positive indicators |
| warning | `#452e00` | warning | Warning states, caution indicators |
| info | `#021542` | info | Informational highlights |
| color-black | `#000000` | unknown | Palette color |
| unknown | `#362411` | unknown | Palette color |
| tp-monitor-foreground-color | `#9d9690` | unknown | Palette color |
| unknown | `#f2f3f1` | unknown | Palette color |
| tp-button-foreground-color | `#d7d7d7` | unknown | Palette color |
| tp-container-background-color | `#1f1f1f` | unknown | Palette color |
| tp-button-background-color-active | `#4b4b4b` | unknown | Palette color |
| unknown | `#bccad3` | unknown | Palette color |
| unknown | `#3155c6` | unknown | Palette color |
| tp-input-foreground-color | `#e7e7e7` | unknown | Palette color |
| tp-button-background-color-focus | `#3b3b3b` | unknown | Palette color |

### CSS Variable Tokens

```css
--tw-border-style: solid;
--background: #fff;
--foreground: #141414;
--muted: #6f6a64;
--tp-base-background-color: #141414f5;
--tp-button-background-color: #2e2e2e;
--tp-button-background-color-active: #474747;
--tp-button-background-color-focus: #3b3b3b;
--tp-button-background-color-hover: #3d3d3d;
--tp-button-foreground-color: #d9d9d9;
--tp-container-background-color: #1f1f1fcc;
--tp-container-background-color-active: #2b2b2bcc;
--tp-container-background-color-focus: #242424cc;
--tp-container-background-color-hover: #292929cc;
--tp-container-foreground-color: #b3b3b3;
--tp-groove-foreground-color: #333;
--tp-input-background-color: #242424;
--tp-input-background-color-active: #333;
--tp-input-background-color-focus: #2b2b2b;
--tp-input-background-color-hover: #2e2e2e;
```


---

## 3. Typography Rules

**Font Stack:**
- **sons** — Heading 1, Heading 2, Heading 3
- **SFMono-Regular** — Body, Caption, Code

**Font Sources:**

```css
@font-face {
  font-family: "sons";
  src: url("fonts/sons-Regular.woff2") format("woff2");
  font-weight: 400;
}
@font-face {
  font-family: "sohneSchmal";
  src: url("fonts/sohneSchmal-500.woff2") format("woff2");
  font-weight: 500;
}
@font-face {
  font-family: "sohneMono";
  src: url("fonts/sohneMono-Regular.woff2") format("woff2");
  font-weight: 400;
}
```

| Role | Font | Size | Weight |
|---|---|---|---|
| Heading 1 | sons | clamp(48px,3.333vw,64px) | 700 |
| Heading 2 | sons | 42px | 700 |
| Heading 3 | sons | 36px | 700 |
| Body | SFMono-Regular | 18px | 400 |
| Caption | SFMono-Regular | clamp(1.0625rem,1.25vw,1.5rem) | 400 |
| Code | SFMono-Regular | 14px | 400 |

**Typographic Rules:**
- Use **sons** for all text — do not mix font families
- Maintain consistent hierarchy: no more than 3-4 font sizes per screen
- Headings use bold (600-700), body uses regular (400)
- Line height: 1.5 for body text, 1.2 for headings
- Use color and opacity for secondary hierarchy, not additional font sizes


---

## 4. Component Stylings

### Layout (1)

**Footer** — `html`

### Navigation (1)

**Navigation** — `html`

### Data Display (2)

**Card** — `html`
- Variants: `gap)]`, `x)]`, `y)]`

**Badge** — `html`

### Data Input (1)

**Button** — `html`
- Animation: 

### Overlay (1)

**Modal** — `html`

### Media (3)

**Image** — `html`

**Icon** — `html`

**Map/Canvas** — `html`



---

## 5. Layout Principles

- **Base spacing unit:** 4px
- **Spacing scale:** 2, 4, 6, 8, 12, 14, 16, 18, 20, 24, 28, 32
- **Border radius:** .25rem, 2px, 2.008px, 4px, 5px, 5.333px, 6px, 8px, 10px, 12px, 16px, 21.333px, 24px, 50px, 999px, inherit
- **Max content width:** 1023px

**Spacing as Meaning:**
| Spacing | Use |
|---|---|
| 4-8px | Tight: related items within a group |
| 12-16px | Medium: between groups |
| 24-32px | Wide: between sections |
| 48px+ | Vast: major section breaks |


---

## 6. Depth & Elevation

### Raised — cards, buttons, interactive elements

- `inset 0 1px 0 rgb(255 255 255/var(--glass-rim-top)),inset 1px 0 0 rgb(255 255 255/var(--glass-rim-side)),inset 0-1px 0 rgb(20 20 20/var(--glass-rim-bottom)),0 1px 3px rgb(20 20 20/var(--glass-shadow-opacity))`

### Z-Index Scale

`0, 1, 2, 5, 10, 20, 30, 40, 50, 100, 1000`



---

## 7. Animation & Motion

This project uses **expressive motion**. Animations are an integral part of the experience.

### CSS Animations

- `@keyframes media-controls-enter`
- `@keyframes caret-blink`
- `@keyframes preloader-pulse`
- `@keyframes swiper-preloader-spin`
- `@keyframes every-app-cube-grid-module__Kbd6RG__cube-center-pulse`

### Animated Components

- **Button**: 

### Motion Guidelines

- Duration: 150-300ms for micro-interactions, 300-500ms for page transitions
- Easing: `ease-out` for enters, `ease-in` for exits
- Always respect `prefers-reduced-motion`


---

## 8. Do's and Don'ts

### Do's

- Use `#141414` as the primary page background
- Use **sons** for all UI text
- Follow the **4px** spacing grid for all margins, padding, and gaps
- Use the defined shadow tokens for elevation — see Section 6
- Use border-radius from the scale: .25rem, 2px, 2.008px, 4px, 5px
- Reuse existing components from Section 4 before creating new ones

### Don'ts

- Don't introduce colors outside this palette — extend the design tokens first
- Don't mix font families — use sons consistently
- Don't use arbitrary spacing values — stick to multiples of 4px
- Don't create custom box-shadow values outside the system tokens
- Don't use arbitrary border-radius values — pick from the defined scale
- Don't duplicate component patterns — check Section 4 first
- Don't use backdrop-blur or blur effects

### Anti-Patterns (detected from codebase)

- No blur or backdrop-blur effects
- No zebra striping on tables/lists


---

## 9. Responsive Behavior

| Name | Value | Source |
|---|---|---|
| sm | 40rem | css |
| md | 48rem | css |
| lg | 64rem | css |
| xl | 74.999rem | css |
| xl | 80rem | css |
| 2xl | 96rem | css |
| sm | 639px | css |
| lg | 1023px | css |
| 2xl | 1400px | css |
| 2xl | 1800px | css |
| 2xl | 1920px | css |

**Approach:** Use `@media (min-width: ...)` queries matching the breakpoints above.


---

## 10. Agent Prompt Guide

Use these as starting points when building new UI:

### Build a Card

```
Background: #15242d
Border: 1px solid #2e2e2e
Radius: 10px
Padding: 16px
Font: sons
Use shadow tokens from Section 6.
```

### Build a Button

```
Primary: bg var(--accent), text white
Ghost: bg transparent, border #2e2e2e
Padding: 8px 16px
Radius: 10px
Hover: opacity 0.9 or lighter shade
Focus: ring with var(--accent)
```

### Build a Page Layout

```
Background: #141414
Max-width: 1023px, centered
Grid: 4px base
Responsive: mobile-first, breakpoints from Section 9
```

### Build a Stats Card

```
Surface: #15242d
Label: #757575 (muted, 12px, uppercase)
Value: #ffffff (primary, 24-32px, bold)
Status: use success/warning/danger from Section 2
```

### Build a Form

```
Input bg: #141414
Input border: 1px solid #2e2e2e
Focus: border-color var(--accent)
Label: #757575 12px
Spacing: 16px between fields
Radius: 10px
```

### General Component

```
1. Read DESIGN.md Sections 2-6 for tokens
2. Colors: only from palette
3. Font: sons, type scale from Section 3
4. Spacing: 4px grid
5. Components: match patterns from Section 4
6. Elevation: shadow tokens
```

## Visual Guide — Screenshots (VISUAL_GUIDE.md)

# paybox — Visual Guide

> Master visual reference. Study every screenshot carefully before implementing any UI.
> Match colors, layout, typography, spacing, and motion states exactly.

**Motion Stack:** **Web Animations API (1 active)**

**WebGL/3D:** Detected (37 canvas elements) — replicate with Three.js or CSS 3D transforms

## Scroll Journey

The page has cinematic scroll animations. Each screenshot below shows the exact visual state at that scroll depth.
**Replicate these transitions precisely** — the design changes dramatically as you scroll.

### Hero — Above the fold

*Scroll position: 0px of 6782px total*

![Hero — Above the fold](../screens/scroll/scroll-000.png)

### 17% scroll depth

*Scroll position: 1000px of 6782px total*

![17% scroll depth](../screens/scroll/scroll-017.png)

### 33% scroll depth

*Scroll position: 1941px of 6782px total*

![33% scroll depth](../screens/scroll/scroll-033.png)

### 50% scroll depth

*Scroll position: 2941px of 6782px total*

![50% scroll depth](../screens/scroll/scroll-050.png)

### 67% scroll depth

*Scroll position: 3941px of 6782px total*

![67% scroll depth](../screens/scroll/scroll-067.png)

### 83% scroll depth

*Scroll position: 4882px of 6782px total*

![83% scroll depth](../screens/scroll/scroll-083.png)

### Footer — End of page

*Scroll position: 5882px of 6782px total*

![Footer — End of page](../screens/scroll/scroll-100.png)

## Video Backgrounds

These videos play as background elements. Use first-frame as poster image while video loads.

### Video 1 (content)

*Source: `/preloader/paybox-logo-anim-hevc.mp4...`*

![Video 1 first frame](../screens/scroll/video-1-frame.png)

### Video 2 (background)

*Source: `https://static.moonpay.com/media/paybox/videos/hero/1080-cube.mp4...`*

![Video 2 first frame](../screens/scroll/video-2-frame.png)

### Video 3 (content)

*Source: `https://paybox.sh/videos/chatgpt_paybox_connect.mp4...`*

![Video 3 first frame](../screens/scroll/video-3-frame.png)

### Video 4 (content)

*Source: `https://paybox.sh/videos/chatgpt_paybox_connect.mp4...`*

![Video 4 first frame](../screens/scroll/video-4-frame.png)

## Full Page Screenshots

### PayBox | Connect Your AI to Your Wallet, Cards, & Credentials

*URL: `https://paybox.sh/`*

![PayBox | Connect Your AI to Your Wallet, Cards, & Credentials](../screens/pages/home.png)

## Section Screenshots

Clipped sections showing individual components in context.

### Section 1 — `section`

*1440×900px*

![Section 1](../screens/sections/home-section-1.png)

## Animations & Motion (ANIMATIONS.md)

# Animation Reference

> Cinematic motion design extracted from live DOM. Follow these specs exactly to recreate the experience.

## Motion Technology Stack

| Library | Type | Notes |
|---------|------|-------|
| **Web Animations API (1 active)** | animation |  |
| Canvas (37 elements) | WebGL/3D | WebGL context detected — likely Three.js or custom shader |

## Scroll Journey

The page is **6,782px** tall. Each frame below shows what the user sees at that scroll depth.

> **Use these screenshots to understand WHAT animates, WHEN it animates, and HOW it moves.**

### 0% — Top / Hero
Scroll position: 0px

![Scroll 0%](../screens/scroll/scroll-000.png)

### 17% — Opening Section
Scroll position: 1,000px

![Scroll 17%](../screens/scroll/scroll-017.png)

### 33% — First Feature Section
Scroll position: 1,941px

![Scroll 33%](../screens/scroll/scroll-033.png)

### 50% — Mid-Page
Scroll position: 2,941px

![Scroll 50%](../screens/scroll/scroll-050.png)

### 67% — Lower Content
Scroll position: 3,941px

![Scroll 67%](../screens/scroll/scroll-067.png)

### 83% — Near Footer
Scroll position: 4,882px

![Scroll 83%](../screens/scroll/scroll-083.png)

### 100% — Bottom / Footer
Scroll position: 5,882px

![Scroll 100%](../screens/scroll/scroll-100.png)

## Video Elements

| # | Role | Autoplay | Loop | Muted | Size | First Frame |
|---|------|----------|------|-------|------|-------------|
| 1 | content | ✓ | — | ✓ | 213×53 | [view](../screens/scroll/video-1-frame.png) |
| 2 | background | ✓ | ✓ | ✓ | 1440×900 | [view](../screens/scroll/video-2-frame.png) |
| 3 | content | — | ✓ | ✓ | 470×264 | [view](../screens/scroll/video-3-frame.png) |
| 4 | content | — | ✓ | ✓ | 470×264 | [view](../screens/scroll/video-4-frame.png) |

**Video 1 first frame:**

![Video 1 Frame](../screens/scroll/video-1-frame.png)

- **Source:** `/preloader/paybox-logo-anim-hevc.mp4`
**Video 2 first frame:**

![Video 2 Frame](../screens/scroll/video-2-frame.png)

- **Source:** `https://static.moonpay.com/media/paybox/videos/hero/1080-cube.mp4`
- **Poster:** `https://static.moonpay.com/media/paybox/images/hero/poster.webp`
**Video 3 first frame:**

![Video 3 Frame](../screens/scroll/video-3-frame.png)

- **Source:** `https://paybox.sh/videos/chatgpt_paybox_connect.mp4`
**Video 4 first frame:**

![Video 4 Frame](../screens/scroll/video-4-frame.png)

- **Source:** `https://paybox.sh/videos/chatgpt_paybox_connect.mp4`

## Scroll Animation Patterns

| Pattern | Library | Element Count | Duration | Delay | Easing |
|---------|---------|---------------|----------|-------|--------|
| parallax / sticky scroll | CSS | 4 | — | — | — |

### CSS Implementation

## CSS Keyframes (5 extracted)

### `@keyframes media-controls-enter`

Duration: `0.3s` · Easing: `ease-out` · Delay: `0s` · Iteration: `1` · Fill: `both`

Used by: `.media-controls-enter`

```css
@keyframes media-controls-enter {
  0% {
    opacity: 0;
  }
}
```

> Opacity fade

### `@keyframes preloader-pulse`

Duration: `2.8s` · Easing: `ease-in-out` · Delay: `0s` · Iteration: `infinite` · Fill: `none`

Used by: `.preloader-pulse`

```css
@keyframes preloader-pulse {
  0%, 100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}
```

> Opacity fade

### `@keyframes swiper-preloader-spin`

Duration: `1s` · Easing: `linear` · Delay: `0s` · Iteration: `infinite` · Fill: `none`

Used by: `:is(.swiper:not(.swiper-watch-progress), .swiper-watch-progress .swiper-slide-vi`

```css
@keyframes swiper-preloader-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
```

> Transform/motion animation

### `@keyframes caret-blink`

```css
@keyframes caret-blink {
  50% {
    opacity: 0;
  }
}
```

> Opacity fade

### `@keyframes every-app-cube-grid-module__Kbd6RG__cube-center-pulse`

```css
@keyframes every-app-cube-grid-module__Kbd6RG__cube-center-pulse {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0);
  }
  12% {
    opacity: var(--cube-pulse-opacity,.55);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1);
  }
}
```

> Fade + motion enter animation

## Motion Tokens (CSS Variables)

### Duration Tokens

```css
--default-transition-duration: .15s;
```

### Easing Tokens

```css
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--ease-in: cubic-bezier(.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, .2, 1);
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
```

## Global Transition Declarations

These `transition` values were extracted from CSS rules across the site:

```css
transition: opacity 0.4s, transform 0.4s;
transition: opacity var(--hover-fade-ms) ease;
```

## How to Recreate This Motion Design

### Step 1 — Install Dependencies

```bash
```

### Step 2 — Scroll-Reveal Pattern

Elements that animate into view follow this pattern:

```css
/* Initial hidden state */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity .15s cubic-bezier(.4, 0, .2, 1),
              transform .15s cubic-bezier(.4, 0, .2, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

### Step 3 — Key Motion Principles

- **WebGL/3D layer detected** — product visualizations use Three.js or custom WebGL. Use `<canvas>` with Three.js for 3D product renders
- **Video backgrounds** — use `<video autoplay loop muted playsinline>` for background videos. Always include a poster image fallback
- **Canvas elements (37)** — animated via requestAnimationFrame loop. Use canvas for particle effects, gradient animations, and WebGL scenes
- **Duration scale:** `.15s` · `0.4s` — use these values, never invent new durations
- **Always add** `@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }`

### Step 4 — Scroll Journey Reference

Match what happens at each scroll position:

- **0%** (`0px`) → `screens/scroll/scroll-000.png`
- **17%** (`1000px`) → `screens/scroll/scroll-017.png`
- **33%** (`1941px`) → `screens/scroll/scroll-033.png`
- **50%** (`2941px`) → `screens/scroll/scroll-050.png`
- **67%** (`3941px`) → `screens/scroll/scroll-067.png`
- **83%** (`4882px`) → `screens/scroll/scroll-083.png`
- **100%** (`5882px`) → `screens/scroll/scroll-100.png`

## Layout & Grid (LAYOUT.md)

# Layout Reference

> Auto-extracted from live DOM. Use this to understand how the site is structured spatially.

## Spacing System

**Base grid:** 4px

**Scale:** `2, 4, 6, 8, 12, 14, 16, 18, 20, 24, 28, 32, 88, 92, 94` px

| Spacing | Semantic Use |
|---------|-------------|
| 4px | Tight — within a component |
| 8px | Medium — between sibling items |
| 16px | Wide — between sections |
| 32px | Vast — major section breaks |

## Flex Layouts

| Element | Direction | Justify | Align | Gap | Children |
|---------|-----------|---------|-------|-----|----------|
| `div.preloader-gradient.fixed` | row | center | center | — | 1 |
| `div.pointer-events-none.fixed` | row | end | — | — | 1 |
| `div.flex.flex-col` | column | — | center | — | 3 |
| `span.isolate.relative` | row | — | — | — | 2 |
| `div.flex.pointer-events-none` | row | — | — | — | 1 |
| `div.absolute.left-1/2` | column | — | — | 21.816px | 2 |
| `section#no-lock-in.lg:flex.lg:min-h-svh` | column | — | — | — | 2 |
| `div.flex.h-full` | column | — | — | — | 1 |
| `div.relative.flex` | row | space-between | end | — | 2 |
| `div.flex.items-center` | row | center | center | 10.667px | 2 |
| `div.connect-scrollbar.flex` | column | — | — | 21.816px | 2 |
| `div.grid-compact-full.flex` | column | — | start | 32px | 2 |
| `span.isolate.relative` | row | — | — | — | 2 |
| `span.relative.inline-flex` | row | — | — | — | 2 |
| `span.relative.inline-flex` | row | — | — | — | 2 |

## Grid Layouts

| Element | Template Columns | Gap | Children |
|---------|-----------------|-----|----------|
| `section#audited.grid-page` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | — | 1 |
| `section#every-app.grid-page.pt-24` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | — | 1 |
| `div.relative.z-50` | `269.625px 111.422px 962.953px` | 6px 24px | 3 |
| `div.grid-page.pt-24` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | — | 1 |
| `div.grid-page` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | — | 1 |
| `div.grid-page.pt-24` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | — | 1 |
| `div.grid-page.py-8` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | — | 1 |
| `div.grid-page.shrink-0` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | — | 1 |
| `div.grid-page.gap-y-4` | `116px 116px 116px 116px 116px 116px 116px 116px 11` | 16px normal | 2 |

## Structural Containers

### `<main>` (`main.relative`)

```
display:          block
children:         6
```

### `<footer>` (`footer#footer.sticky.bottom-[min(0px,calc(100dvh-var(--foote`)

```
display:          block
children:         2
```

### `<section>` (`section#hero.sticky.top-0`)

```
display:          block
children:         1
```

### `<section>` (`section#any-model`)

```
display:          block
children:         2
```

### `<section>` (`section#one-vault`)

```
display:          block
children:         2
```

### `<section>` (`section#clients.pb-8.lg:pb-0`)

```
display:          block
children:         2
```

### `<section>` (`section#audited.grid-page`)

```
display:          grid
grid-template-columns: 116px 116px 116px 116px 116px 116px 116px 116px 116px 116px 
padding:          0px 24.0048px
children:         1
```

### `<section>` (`section#every-app.grid-page.pt-24`)

```
display:          grid
grid-template-columns: 116px 116px 116px 116px 116px 116px 116px 116px 116px 116px 
padding:          0px 24.0048px 128px
children:         1
```

### `<section>` (`section#no-lock-in.lg:flex.lg:min-h-svh`)

```
display:          flex
flex-direction:   column
justify-content:  —
align-items:      —
children:         2
```

## Layout Rules

- Primary layout system: **Flexbox**
- Secondary layout system: **CSS Grid** (used for card grids and multi-column layouts)
- Every spacing value must be a multiple of **4px**
- Never use arbitrary margin/padding values outside the spacing scale

## Component Patterns (COMPONENTS.md)

# Component Reference

> Repeated DOM patterns detected by structural analysis. Each component appeared 3+ times.

## Detected Components

| Component | Category | Instances | Key Classes |
|-----------|----------|-----------|-------------|
| **Absolute** | unknown | 26× | `.absolute`, `.inset-0`, `.pointer-events-none` |
| **Mr 8** | unknown | 22× | `.mr-8`, `.shrink-0`, `.w-[clamp(348px,24.167vw,464px)]` |
| **Bg White/50** | unknown | 22× | `.bg-white/50`, `.border`, `.border-[rgba(239,239,239,0.5)]` |
| **Flex** | card | 22× | `.flex`, `.gap-2`, `.items-center` |
| **Bg White** | unknown | 22× | `.bg-white`, `.flex-1`, `.min-h-px` |
| **Absolute** | unknown | 22× | `.absolute`, `.h-full`, `.inset-0` |
| **Absolute** | unknown | 22× | `.absolute`, `.backdrop-blur-sm`, `.bg-white/50` |
| **Leading [1.4]** | unknown | 20× | `.leading-[1.4]`, `.text-[clamp(16px,1.146vw,22px)]`, `.whitespace-nowrap` |
| **Inline Flex** | unknown | 6× | `.inline-flex`, `.isolate`, `.relative` |
| **Flex** | card | 6× | `.flex`, `.gap-[inherit]`, `.items-center` |
| **Font Sans** | card | 5× | `.font-sans`, `.gap-[0.18em]`, `.inline-flex` |
| **Absolute** | unknown | 5× | `.absolute`, `.h-full`, `.inset-0` |
| **Absolute** | card | 4× | `.absolute`, `.flex`, `.inset-0` |
| **Bg [#Fcfcfc]** | unknown | 4× | `.bg-[#fcfcfc]`, `.border`, `.border-[#fbfbfb]` |
| **Bg [#Fafafa]** | card | 4× | `.bg-[#fafafa]`, `.flex`, `.flex-col` |
| **Bg White** | unknown | 4× | `.bg-white`, `.border`, `.border-black/5` |
| **Chat Input Scroll** | form-field | 4× | `.chat-input-scroll`, `.col-span-2`, `.col-start-1` |
| **Col Start 2** | card | 4× | `.col-start-2`, `.flex`, `.gap-1` |
| **Border [0.65px]** | button | 3× | `.border-[0.65px]`, `.border-black/20`, `.duration-300` |
| **Col Start 1** | unknown | 3× | `.col-start-1`, `.duration-300`, `.opacity-0` |

## Cards

### Flex

**Instances found:** 22

**CSS classes:** `.flex` `.gap-2` `.items-center`

**HTML structure:**

```html
<div class="flex items-center gap-2 lg:gap-[10.667px]"><span class="relative -top-px size-2 lg:size-[10.667px]" style="background:#15242D"></span><span class="text-[clamp(16px,1.146vw,22px)] leading-[1.4] whitespace-nowrap" style="color:#15242D">Dining</span></div>
```

**Base styles (from design tokens):**

```css
.flex {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 8px;
}```

### Flex

**Instances found:** 6

**CSS classes:** `.flex` `.gap-[inherit]` `.items-center` `.justify-center` `.relative` `.size-full`

**HTML structure:**

```html
<span class="relative z-10 flex size-full items-center justify-center gap-[inherit]"><span aria-hidden="true" class="relative block shrink-0 overflow-hidden size-[calc(18*var(--u))]" style="--icon-roll-duration:360ms;--icon-roll-distance:24px"><img src="/logos/ic-model-openai.svg" alt="" class="absolute inset-0 size-full object-contain transition-[transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)] [transition-duration:var(--icon-roll-duration)] group-hover:[transform:translateY(calc(var(--icon-roll-distance)*-1))] group-focus-visible:[transform:translateY(calc(var(--icon-roll-distance)*-1))]
```

**Base styles (from design tokens):**

```css
.flex {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 8px;
}```

### Font Sans

**Instances found:** 5

**CSS classes:** `.font-sans` `.gap-[0.18em]` `.inline-flex` `.items-center` `.leading-none` `.whitespace-nowrap`

**HTML structure:**

```html
<span class="inline-flex items-center gap-[0.18em] whitespace-nowrap font-sans leading-none"><img src="/logos/ic-model-openai.svg" alt="" class="shrink-0 object-contain size-[0.9em]"><span>ChatGPT</span></span>
```

**Base styles (from design tokens):**

```css
.font-sans {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 8px;
}```

### Absolute

**Instances found:** 4

**CSS classes:** `.absolute` `.flex` `.inset-0` `.items-center` `.justify-start`

**HTML structure:**

```html
<span data-title-face="true" aria-hidden="false" class="absolute inset-0 flex items-center justify-start"><span class="inline-flex items-center gap-[0.18em] whitespace-nowrap font-sans leading-none"><img src="/logos/ic-model-openai.svg" alt="" class="shrink-0 object-contain size-[0.9em]"><span>ChatGPT</span></span></span>
```

**Base styles (from design tokens):**

```css
.absolute {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 8px;
}```

### Bg [#Fafafa]

**Instances found:** 4

**CSS classes:** `.bg-[#fafafa]` `.flex` `.flex-col` `.gap-[43px]` `.h-full` `.items-center`

**HTML structure:**

```html
<div class="flex h-full w-full flex-col items-center gap-[43px] bg-[#fafafa] px-4 pt-6 lg:relative lg:block lg:bg-[#fcfcfc] lg:px-0 lg:pt-0"><div class="flex h-7 shrink-0 items-center justify-center lg:absolute lg:top-[clamp(28px,3.047vw,58.5px)] lg:left-1/2 lg:h-12 lg:-translate-x-1/2"><img src="/logos/wordmark-chatgpt.svg" alt="ChatGPT" class="inline-block h-[0.95em] w-[3.984em] object-fill text-[24px] lg:text-[42px]"></div><div class="grid h-[68px] w-full max-w-[338px] grid-cols-[1fr_auto] grid-rows-[18px_24px] gap-y-2.5 rounded-[24px] border border-black/5 bg-white px-3 py-2 text-[#141414]
```

**Base styles (from design tokens):**

```css
.bg-[#fafafa] {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 8px;
}```

### Col Start 2

**Instances found:** 4

**CSS classes:** `.col-start-2` `.flex` `.gap-1` `.items-center` `.row-start-2` `.shrink-0`

**HTML structure:**

```html
<div class="col-start-2 row-start-2 flex shrink-0 items-center gap-1 lg:gap-4"><svg viewBox="0 0 16 16" class="size-6 shrink-0 text-current opacity-70 lg:size-8" aria-hidden="true"><rect x="5.75" y="1.75" width="4.5" height="8" rx="2.25" stroke="currentColor" stroke-width="1.3" fill="none"></rect><path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.5" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"></path></svg><span class="relative flex size-6 shrink-0 items-center justify-center text-white lg:size-12 rounded-full bg-[#141414]"><svg viewBox="0 0 14 14" class="w-[38%] text-wh
```

**Base styles (from design tokens):**

```css
.col-start-2 {
  background: #15242d;
  border: 1px solid #2e2e2e;
  border-radius: 10px;
  padding: 8px;
}```

## Buttons

### Border [0.65px]

**Instances found:** 3

**CSS classes:** `.border-[0.65px]` `.border-black/20` `.duration-300` `.flex` `.group` `.h-[clamp(32px,2.222vw,42.667px)]`

**HTML structure:**

```html
<button class="relative isolate overflow-hidden group flex h-[clamp(32px,2.222vw,42.667px)] w-[clamp(48px,3.333vw,64px)] items-center justify-center rounded-full border-[0.65px] transition-colors duration-300 border-black/20" style="appearance:none;-webkit-appearance:none;border:0;border-radius:999px;background-color:rgba(117, 117, 117, 0.01);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)" type="button" aria-label="Show Claude Connected"><canvas aria-hidden="true" class="pointer-events-none absolute inset-0 size-full" width="48" height="32"></canvas><span class="relative z-10 fl
```

**Base styles (from design tokens):**

```css
.border-[0.65px] {
  color: #ffffff;
  border-radius: 10px;
  padding: 4px 8px;
  cursor: pointer;
}```

## Form Fields

### Chat Input Scroll

**Instances found:** 4

**CSS classes:** `.chat-input-scroll` `.col-span-2` `.col-start-1` `.leading-[1.4]` `.min-w-0` `.overflow-x-hidden`

**HTML structure:**

```html
<span class="chat-input-scroll col-span-2 col-start-1 row-start-1 min-w-0 overflow-x-hidden overflow-y-hidden text-left text-[12px] leading-[1.4] whitespace-nowrap text-current lg:flex-1 lg:text-[18px] lg:leading-[1.4]"><span>Pay this $9 invoice for me, confirm in P…</span><span class="ml-px inline-block h-[1.1em] w-px translate-y-[0.2em] bg-current align-baseline animate-[caret-blink_1.1s_steps(1)_infinite]"></span><span class="inline-block w-2 lg:w-4" aria-hidden="true"></span></span>
```

**Base styles (from design tokens):**

```css
.chat-input-scroll {
  background: #15242d;
  padding: 4px;
}```

## Other Components

### Absolute

**Instances found:** 26

**CSS classes:** `.absolute` `.inset-0` `.pointer-events-none` `.size-full`

**HTML structure:**

```html
<canvas aria-hidden="true" class="pointer-events-none absolute inset-0 size-full" width="48" height="32"></canvas>
```

**Base styles (from design tokens):**

```css
.absolute {
  background: #15242d;
  padding: 4px;
}```

### Mr 8

**Instances found:** 22

**CSS classes:** `.mr-8` `.shrink-0` `.w-[clamp(348px,24.167vw,464px)]`

**HTML structure:**

```html
<div class="mr-8 w-[clamp(348px,24.167vw,464px)] shrink-0" style="translate: none; rotate: none; scale: none; transform: translate(0px, 0px);"><article class="flex h-[510px] w-full flex-col gap-6 overflow-hidden rounded-[4px] border border-[rgba(239,239,239,0.5)] bg-white/50 p-6 shadow-[0px_5px_8px_0px_rgba(0,0,0,0.05)] lg:h-[clamp(540px,calc(120px+29.167vw),680px)] lg:p-8"><div class="flex items-center gap-2 lg:gap-[10.667px]"><span class="relative -top-px size-2 lg:size-[10.667px]" style="background:#15242D"></span><span class="text-[clamp(16px,1.146vw,22px)] leading-[1.4] whitespace-nowrap"
```

**Base styles (from design tokens):**

```css
.mr-8 {
  background: #15242d;
  padding: 4px;
}```

### Bg White/50

**Instances found:** 22

**CSS classes:** `.bg-white/50` `.border` `.border-[rgba(239,239,239,0.5)]` `.flex` `.flex-col` `.gap-6`

**HTML structure:**

```html
<article class="flex h-[510px] w-full flex-col gap-6 overflow-hidden rounded-[4px] border border-[rgba(239,239,239,0.5)] bg-white/50 p-6 shadow-[0px_5px_8px_0px_rgba(0,0,0,0.05)] lg:h-[clamp(540px,calc(120px+29.167vw),680px)] lg:p-8"><div class="flex items-center gap-2 lg:gap-[10.667px]"><span class="relative -top-px size-2 lg:size-[10.667px]" style="background:#15242D"></span><span class="text-[clamp(16px,1.146vw,22px)] leading-[1.4] whitespace-nowrap" style="color:#15242D">Dining</span></div><div class="relative min-h-px flex-1 overflow-hidden bg-white"><img src="https://static.moonpay.com/m
```

**Base styles (from design tokens):**

```css
.bg-white/50 {
  background: #15242d;
  padding: 4px;
}```

### Bg White

**Instances found:** 22

**CSS classes:** `.bg-white` `.flex-1` `.min-h-px` `.overflow-hidden` `.relative`

**HTML structure:**

```html
<div class="relative min-h-px flex-1 overflow-hidden bg-white"><img src="https://static.moonpay.com/media/paybox/images/use-cases/dining.webp" alt="" loading="lazy" decoding="async" fetchpriority="low" draggable="false" class="absolute inset-0 h-full w-full object-cover"><div class="use-case-bubble absolute inline-flex items-center rounded-[16px] border-[0.634px] border-white bg-white/50 p-[14px] backdrop-blur-sm lg:rounded-[21.333px] lg:border-[0.845px]" data-bubble-width="236.048" data-bubble-corner="tl" data-hotspot-x="119" data-hotspot-y="256" style="border-top-left-radius: 0px; --bubble-x
```

**Base styles (from design tokens):**

```css
.bg-white {
  background: #15242d;
  padding: 4px;
}```

### Absolute

**Instances found:** 22

**CSS classes:** `.absolute` `.h-full` `.inset-0` `.object-cover` `.w-full`

**HTML structure:**

```html
<img src="https://static.moonpay.com/media/paybox/images/use-cases/dining.webp" alt="" loading="lazy" decoding="async" fetchpriority="low" draggable="false" class="absolute inset-0 h-full w-full object-cover">
```

**Base styles (from design tokens):**

```css
.absolute {
  background: #15242d;
  padding: 4px;
}```

### Absolute

**Instances found:** 22

**CSS classes:** `.absolute` `.backdrop-blur-sm` `.bg-white/50` `.border-[0.634px]` `.border-white` `.inline-flex`

**HTML structure:**

```html
<div class="use-case-bubble absolute inline-flex items-center rounded-[16px] border-[0.634px] border-white bg-white/50 p-[14px] backdrop-blur-sm lg:rounded-[21.333px] lg:border-[0.845px]" data-bubble-width="236.048" data-bubble-corner="tl" data-hotspot-x="119" data-hotspot-y="256" style="border-top-left-radius: 0px; --bubble-x: 0%; --bubble-y: 0%; transform-origin: left top; width: 167px; max-width: calc(100% - 16px); left: 83.895px; top: 183.485px;"><p class="text-[clamp(16px,1.043vw,20px)] text-foreground leading-[1.4] text-pretty" style="font-size: 14px;">Book a table for four at Carbone, F
```

**Base styles (from design tokens):**

```css
.absolute {
  background: #15242d;
  padding: 4px;
}```

### Leading [1.4]

**Instances found:** 20

**CSS classes:** `.leading-[1.4]` `.text-[clamp(16px,1.146vw,22px)]` `.whitespace-nowrap`

**HTML structure:**

```html
<span class="text-[clamp(16px,1.146vw,22px)] leading-[1.4] whitespace-nowrap" style="color:#15242D">Dining</span>
```

**Base styles (from design tokens):**

```css
.leading-[1.4] {
  background: #15242d;
  padding: 4px;
}```

### Inline Flex

**Instances found:** 6

**CSS classes:** `.inline-flex` `.isolate` `.relative`

**HTML structure:**

```html
<span class="isolate relative inline-flex"><button class="relative isolate overflow-hidden group flex h-[clamp(32px,2.222vw,42.667px)] w-[clamp(48px,3.333vw,64px)] items-center justify-center rounded-full border-[0.65px] transition-colors duration-300 border-black/50 bg-[#141414]" style="appearance:none;-webkit-appearance:none;border:0;border-radius:999px;background-color:#141414;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)" type="button" aria-label="Show ChatGPT Connected"><canvas aria-hidden="true" class="pointer-events-none absolute inset-0 size-full" width="48" height="32"
```

**Base styles (from design tokens):**

```css
.inline-flex {
  background: #15242d;
  padding: 4px;
}```

### Absolute

**Instances found:** 5

**CSS classes:** `.absolute` `.h-full` `.inset-0` `.pointer-events-none` `.w-full`

**HTML structure:**

```html
<canvas aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full" width="864" height="540"></canvas>
```

**Base styles (from design tokens):**

```css
.absolute {
  background: #15242d;
  padding: 4px;
}```

### Bg [#Fcfcfc]

**Instances found:** 4

**CSS classes:** `.bg-[#fcfcfc]` `.border` `.border-[#fbfbfb]` `.h-full` `.overflow-hidden` `.rounded-[5px]`

**HTML structure:**

```html
<div class="h-full w-full overflow-hidden rounded-[5px] border border-[#fbfbfb] bg-[#fcfcfc] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.05)] lg:rounded-[8px] lg:border-black/5 lg:shadow-[0px_4px_8px_0px_rgba(0,0,0,0.05)]"><div class="flex h-full w-full flex-col items-center gap-[43px] bg-[#fafafa] px-4 pt-6 lg:relative lg:block lg:bg-[#fcfcfc] lg:px-0 lg:pt-0"><div class="flex h-7 shrink-0 items-center justify-center lg:absolute lg:top-[clamp(28px,3.047vw,58.5px)] lg:left-1/2 lg:h-12 lg:-translate-x-1/2"><img src="/logos/wordmark-chatgpt.svg" alt="ChatGPT" class="inline-block h-[0.95em] w-[3.984em]
```

**Base styles (from design tokens):**

```css
.bg-[#fcfcfc] {
  background: #15242d;
  padding: 4px;
}```

### Bg White

**Instances found:** 4

**CSS classes:** `.bg-white` `.border` `.border-black/5` `.gap-y-2.5` `.grid` `.grid-cols-[1fr_auto]`

**HTML structure:**

```html
<div class="grid h-[68px] w-full max-w-[338px] grid-cols-[1fr_auto] grid-rows-[18px_24px] gap-y-2.5 rounded-[24px] border border-black/5 bg-white px-3 py-2 text-[#141414] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.06)] lg:absolute lg:top-[clamp(118px,10.391vw,199.5px)] lg:left-1/2 lg:flex lg:h-[72px] lg:w-[calc(100%-114px)] lg:max-w-[854px] lg:-translate-x-1/2 lg:items-center lg:gap-6 lg:rounded-full lg:p-3 lg:pl-4"><svg viewBox="0 0 16 16" class="col-start-1 row-start-2 size-6 shrink-0 self-center text-current opacity-70 lg:size-6" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" 
```

**Base styles (from design tokens):**

```css
.bg-white {
  background: #15242d;
  padding: 4px;
}```

### Col Start 1

**Instances found:** 3

**CSS classes:** `.col-start-1` `.duration-300` `.opacity-0` `.row-start-1` `.transition-opacity` `.whitespace-nowrap`

**HTML structure:**

```html
<span class="col-start-1 row-start-1 whitespace-nowrap transition-opacity duration-300 opacity-0">Claude Connected</span>
```

**Base styles (from design tokens):**

```css
.col-start-1 {
  background: #15242d;
  padding: 4px;
}```

## Component Rules

- Match class names exactly from the patterns above
- Each component instance must be visually identical to others of its type
- Do not add extra wrappers or change the DOM structure
- Use `#2e2e2e` for all dividers within components

## Interactions & States (INTERACTIONS.md)

# Interaction Reference

> Micro-interactions extracted from live DOM. Recreate these exactly for authentic feel.

## Coverage

| Component Type | Count | States Captured |
|----------------|-------|----------------|
| Button | 3 | default, hover, focus |
| Link | 3 | default, hover, focus |

## Transition System

These transition declarations were extracted from interactive elements:

```css
transition: width 0.45s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.45s cubic-bezier(0.65, 0, 0.35, 1);
transition: all;
```

Apply these to all interactive elements. Never invent new durations or easings.

## Button Interactions

### Button 1 — `Go to slide 1`

**States:**

- Default: `../screens/states/button-1-default.png`
- Hover: `../screens/states/button-1-hover.png`
- Focus: `../screens/states/button-1-focus.png`

**On focus:**

```css
/* outline: rgb(20, 20, 20) none 3px → */ outline: rgb(16, 16, 16) auto 1px;
/* outline-color: rgb(20, 20, 20) → */ outline-color: rgb(16, 16, 16);
```

**Transition:** `width 0.45s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.45s cubic-bezier(0.65, 0, 0.35, 1)`

### Button 2 — `Go to slide 2`

**States:**

- Default: `../screens/states/button-2-default.png`
- Hover: `../screens/states/button-2-hover.png`
- Focus: `../screens/states/button-2-focus.png`

**On focus:**

```css
/* outline: rgb(20, 20, 20) none 3px → */ outline: rgb(16, 16, 16) auto 1px;
/* outline-color: rgb(20, 20, 20) → */ outline-color: rgb(16, 16, 16);
```

**Transition:** `width 0.45s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.45s cubic-bezier(0.65, 0, 0.35, 1)`

### Button 3 — `Go to slide 3`

**States:**

- Default: `../screens/states/button-3-default.png`
- Hover: `../screens/states/button-3-hover.png`
- Focus: `../screens/states/button-3-focus.png`

**On focus:**

```css
/* outline: rgb(20, 20, 20) none 3px → */ outline: rgb(16, 16, 16) auto 1px;
/* outline-color: rgb(20, 20, 20) → */ outline-color: rgb(16, 16, 16);
```

**Transition:** `width 0.45s cubic-bezier(0.65, 0, 0.35, 1), background-color 0.45s cubic-bezier(0.65, 0, 0.35, 1)`

## Link Interactions

### Link 1 — `Claude`

**States:**

- Default: `../screens/states/link-1-default.png`
- Hover: `../screens/states/link-1-hover.png`
- Focus: `../screens/states/link-1-focus.png`

**On focus:**

```css
/* outline: rgb(20, 20, 20) none 3px → */ outline: rgb(16, 16, 16) auto 1px;
/* outline-color: rgb(20, 20, 20) → */ outline-color: rgb(16, 16, 16);
```

**Transition:** `all`

### Link 2 — `ChatGPT`

**States:**

- Default: `../screens/states/link-2-default.png`
- Hover: `../screens/states/link-2-hover.png`
- Focus: `../screens/states/link-2-focus.png`

**On focus:**

```css
/* outline: rgb(20, 20, 20) none 3px → */ outline: rgb(16, 16, 16) auto 1px;
/* outline-color: rgb(20, 20, 20) → */ outline-color: rgb(16, 16, 16);
```

**Transition:** `all`

### Link 3 — `Gemini`

**States:**

- Default: `../screens/states/link-3-default.png`
- Hover: `../screens/states/link-3-hover.png`
- Focus: `../screens/states/link-3-focus.png`

**On focus:**

```css
/* outline: rgb(20, 20, 20) none 3px → */ outline: rgb(16, 16, 16) auto 1px;
/* outline-color: rgb(20, 20, 20) → */ outline-color: rgb(16, 16, 16);
```

**Transition:** `all`

## Interaction Rules

- Focus states use **outline** (not box-shadow) — always match the extracted focus ring
- Transition durations in use: `0.45s`
- Always respect `prefers-reduced-motion` — set all transitions to `0s` when enabled

## Design Tokens — JSON Files

### tokens/colors.json
```json
{
  "$schema": "https://design-tokens.github.io/community-group/format/",
  "core": {
    "background": {
      "value": "#141414",
      "role": "background",
      "name": "foreground"
    },
    "text-primary": {
      "value": "#ffffff",
      "role": "text-primary",
      "name": "theme-color"
    },
    "surface": {
      "value": "#15242d",
      "role": "surface"
    },
    "text-muted": {
      "value": "#757575",
      "role": "text-muted"
    },
    "border": {
      "value": "#2e2e2e",
      "role": "border",
      "name": "tp-button-background-color"
    }
  },
  "status": {
    "success": {
      "value": "#1c4c11",
      "role": "success"
    },
    "warning": {
      "value": "#452e00",
      "role": "warning"
    },
    "danger": {
      "value": "#d97757",
      "role": "danger"
    }
  },
  "extended": {
    "color-021542": {
      "value": "#021542",
      "role": "info"
    },
    "color-black": {
      "value": "#000000",
      "role": "unknown",
      "name": "color-black"
    },
    "color-362411": {
      "value": "#362411",
      "role": "unknown"
    },
    "tp-monitor-foreground-color": {
      "value": "#9d9690",
      "role": "unknown",
      "name": "tp-monitor-foreground-color"
    },
    "color-f2f3f1": {
      "value": "#f2f3f1",
      "role": "unknown"
    },
    "tp-button-foreground-color": {
      "value": "#d7d7d7",
      "role": "unknown",
      "name": "tp-button-foreground-color"
    },
    "tp-container-background-color": {
      "value": "#1f1f1f",
      "role": "unknown",
      "name": "tp-container-background-color"
    },
    "tp-button-background-color-active": {
      "value": "#4b4b4b",
      "role": "unknown",
      "name": "tp-button-background-color-active"
    },
    "color-bccad3": {
      "value": "#bccad3",
      "role": "unknown"
    },
    "color-3155c6": {
      "value": "#3155c6",
      "role": "unknown"
    },
    "tp-input-foreground-color": {
      "value": "#e7e7e7",
      "role": "unknown",
      "name": "tp-input-foreground-color"
    },
    "tp-button-background-color-focus": {
      "value": "#3b3b3b",
      "role": "unknown",
      "name": "tp-button-background-color-focus"
    }
  },
  "meta": {
    "theme": "dark",
    "extracted": "2026-08-16"
  }
}
```

### tokens/spacing.json
```json
{
  "base": {
    "value": "4px",
    "description": "Grid unit — all spacing must be multiples of this"
  },
  "unit": "px",
  "scale": {
    "xs": {
      "value": "2px",
      "px": 2
    },
    "sm": {
      "value": "4px",
      "px": 4
    },
    "md": {
      "value": "6px",
      "px": 6
    },
    "lg": {
      "value": "8px",
      "px": 8
    },
    "xl": {
      "value": "12px",
      "px": 12
    },
    "2xl": {
      "value": "14px",
      "px": 14
    },
    "3xl": {
      "value": "16px",
      "px": 16
    },
    "4xl": {
      "value": "18px",
      "px": 18
    },
    "5xl": {
      "value": "20px",
      "px": 20
    },
    "6xl": {
      "value": "24px",
      "px": 24
    }
  },
  "multipliers": {
    "1x": {
      "value": "4px",
      "raw": 4
    },
    "2x": {
      "value": "8px",
      "raw": 8
    },
    "3x": {
      "value": "12px",
      "raw": 12
    },
    "4x": {
      "value": "16px",
      "raw": 16
    },
    "5x": {
      "value": "20px",
      "raw": 20
    },
    "6x": {
      "value": "24px",
      "raw": 24
    },
    "7x": {
      "value": "28px",
      "raw": 28
    },
    "8x": {
      "value": "32px",
      "raw": 32
    },
    "9x": {
      "value": "36px",
      "raw": 36
    },
    "10x": {
      "value": "40px",
      "raw": 40
    },
    "11x": {
      "value": "44px",
      "raw": 44
    },
    "12x": {
      "value": "48px",
      "raw": 48
    },
    "13x": {
      "value": "52px",
      "raw": 52
    },
    "14x": {
      "value": "56px",
      "raw": 56
    },
    "15x": {
      "value": "60px",
      "raw": 60
    },
    "16x": {
      "value": "64px",
      "raw": 64
    }
  },
  "meta": {
    "totalValues": 15,
    "min": 2,
    "max": 94
  }
}
```

### tokens/typography.json
```json
{
  "families": [
    "sons",
    "SFMono-Regular"
  ],
  "scale": {
    "heading-1": {
      "fontFamily": "sons",
      "fontSize": "clamp(48px,3.333vw,64px)",
      "fontWeight": "700",
      "lineHeight": null,
      "source": "css"
    },
    "heading-2": {
      "fontFamily": "sons",
      "fontSize": "42px",
      "fontWeight": "700",
      "lineHeight": null,
      "source": "css"
    },
    "heading-3": {
      "fontFamily": "sons",
      "fontSize": "36px",
      "fontWeight": "700",
      "lineHeight": null,
      "source": "css"
    },
    "body": {
      "fontFamily": "SFMono-Regular",
      "fontSize": "18px",
      "fontWeight": "400",
      "lineHeight": null,
      "source": "css"
    },
    "caption": {
      "fontFamily": "SFMono-Regular",
      "fontSize": "clamp(1.0625rem,1.25vw,1.5rem)",
      "fontWeight": "400",
      "lineHeight": null,
      "source": "css"
    },
    "code": {
      "fontFamily": "SFMono-Regular",
      "fontSize": "14px",
      "fontWeight": "400",
      "lineHeight": null,
      "source": "css"
    }
  },
  "fontFaces": [
    {
      "family": "sons",
      "src": "https://paybox.sh/_next/static/media/Sohne_Buch-s.p.3flf5ur6f1trp.woff2",
      "format": "woff2",
      "weight": "400"
    },
    {
      "family": "sohneSchmal",
      "src": "https://paybox.sh/_next/static/media/SohneSchmal_Kraftig-s.2_mxf4j-w2eb7.woff2",
      "format": "woff2",
      "weight": "500"
    },
    {
      "family": "sohneMono",
      "src": "https://paybox.sh/_next/static/media/SohneMono_Buch-s.25jdrhq18u3s0.woff2",
      "format": "woff2",
      "weight": "400"
    }
  ],
  "rules": {
    "maxSizesPerScreen": 4,
    "headingWeightRange": "600-700",
    "bodyWeight": 400,
    "lineHeightBody": 1.5,
    "lineHeightHeading": 1.2
  }
}
```

## Bundled Fonts (fonts/)

The following font files are bundled in the `fonts/` directory:

- `fonts/sohneMono-Regular.woff2`
- `fonts/sohneSchmal-500.woff2`
- `fonts/sons-Regular.woff2`

Use these local font files in `@font-face` declarations instead of fetching from Google Fonts.

## Screenshots Inventory (screens/)

> Study all screenshots carefully before implementing any UI. Match every visual detail exactly.

### Scroll Journey (screens/scroll/)

*Cinematic scroll states — page visual at each scroll depth*

![scroll-000.png](screens/scroll/scroll-000.png)

![scroll-017.png](screens/scroll/scroll-017.png)

![scroll-033.png](screens/scroll/scroll-033.png)

![scroll-050.png](screens/scroll/scroll-050.png)

![scroll-067.png](screens/scroll/scroll-067.png)

![scroll-083.png](screens/scroll/scroll-083.png)

![scroll-100.png](screens/scroll/scroll-100.png)

![video-1-frame.png](screens/scroll/video-1-frame.png)

![video-2-frame.png](screens/scroll/video-2-frame.png)

![video-3-frame.png](screens/scroll/video-3-frame.png)

![video-4-frame.png](screens/scroll/video-4-frame.png)

### Full Page Screenshots (screens/pages/)

*Full-page screenshots of each crawled URL*

![home.png](screens/pages/home.png)

### Section Clips (screens/sections/)

*Clipped individual sections and components*

![home-section-1.png](screens/sections/home-section-1.png)

### Interaction States (screens/states/)

*Hover, focus, and active state captures*

![button-1-default.png](screens/states/button-1-default.png)

![button-1-focus.png](screens/states/button-1-focus.png)

![button-1-hover.png](screens/states/button-1-hover.png)

![button-2-default.png](screens/states/button-2-default.png)

![button-2-focus.png](screens/states/button-2-focus.png)

![button-2-hover.png](screens/states/button-2-hover.png)

![button-3-default.png](screens/states/button-3-default.png)

![button-3-focus.png](screens/states/button-3-focus.png)

![button-3-hover.png](screens/states/button-3-hover.png)

![link-1-default.png](screens/states/link-1-default.png)

![link-1-focus.png](screens/states/link-1-focus.png)

![link-1-hover.png](screens/states/link-1-hover.png)

![link-2-default.png](screens/states/link-2-default.png)

![link-2-focus.png](screens/states/link-2-focus.png)

![link-2-hover.png](screens/states/link-2-hover.png)

![link-3-default.png](screens/states/link-3-default.png)

![link-3-focus.png](screens/states/link-3-focus.png)

![link-3-hover.png](screens/states/link-3-hover.png)

### Screenshot Index (screens/INDEX.md)

# Screenshot Index

## Scroll Journey

> Shows the cinematic state at each point of the page

| Scroll | Y Position | File |
|--------|-----------|------|
| 0% | 0px | `screens/scroll/scroll-000.png` |
| 17% | 1000px | `screens/scroll/scroll-017.png` |
| 33% | 1941px | `screens/scroll/scroll-033.png` |
| 50% | 2941px | `screens/scroll/scroll-050.png` |
| 67% | 3941px | `screens/scroll/scroll-067.png` |
| 83% | 4882px | `screens/scroll/scroll-083.png` |
| 100% | 5882px | `screens/scroll/scroll-100.png` |

## Video First Frames

- Video 1 (content): `screens/scroll/video-1-frame.png`
- Video 2 (background): `screens/scroll/video-2-frame.png`
- Video 3 (content): `screens/scroll/video-3-frame.png`
- Video 4 (content): `screens/scroll/video-4-frame.png`

## Pages

| Page | URL | File |
|------|-----|------|
| PayBox | Connect Your AI to Your Wallet, Cards, & Credentials | `https://paybox.sh/` | `screens/pages/home.png` |

## Sections

| Page | Section | File |
|------|---------|------|
| home | #1 (section) | `screens/sections/home-section-1.png` |

## Homepage Screenshots (screenshots/)

![homepage.png](screenshots/homepage.png)

