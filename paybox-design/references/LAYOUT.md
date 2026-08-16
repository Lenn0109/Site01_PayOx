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

