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

