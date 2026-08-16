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

