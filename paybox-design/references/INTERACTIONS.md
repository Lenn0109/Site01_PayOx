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

