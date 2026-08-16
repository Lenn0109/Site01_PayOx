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
  src: url("https://paybox.sh/_next/static/media/Sohne_Buch-s.p.3flf5ur6f1trp.woff2") format("woff2");
  font-weight: 400;
}
@font-face {
  font-family: "sohneSchmal";
  src: url("https://paybox.sh/_next/static/media/SohneSchmal_Kraftig-s.2_mxf4j-w2eb7.woff2") format("woff2");
  font-weight: 500;
}
@font-face {
  font-family: "sohneMono";
  src: url("https://paybox.sh/_next/static/media/SohneMono_Buch-s.25jdrhq18u3s0.woff2") format("woff2");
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
