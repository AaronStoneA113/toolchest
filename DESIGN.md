---
name: toolchest
theme: Warm Stone & Obsidian Directory
stack: Static HTML + CSS + Vanilla JS
---

# DESIGN.md — ToolChest

## 1. Visual Theme & Atmosphere
Clean, tactile directory for local-first browser utilities. Pairs a warm stone canvas with obsidian contrast and amber highlights.

## 2. Colours & Palette Roles
- **Canvas (`--stone`):** `#d4d2cf`
- **Light Surface (`--stone-light`):** `#e6e4e0`
- **Dark Surface (`--obsidian`):** `#141312`
- **Paper (`--paper`):** `#ffffff`
- **Ink (`--ink`):** `#1f1f1f`
- **Muted (`--muted`):** `#5a5855`
- **Accent (`--amber`):** `#f59e0b`

## 3. Typography Rules
- **Body Font:** `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Base Size:** `clamp(15px, 0.95rem + 0.15vw, 17px)`, `line-height: 1.5`, `-webkit-font-smoothing: antialiased`

## 4. Layout & Standardised Spacing
- **Container (`.container`):** `max-width: clamp(1140px, 86vw, 1460px)`, `padding: 0 clamp(16px, 3vw, 40px)`.
- **Header (`.topbar`):** Fixed top bar (`padding: 14px 0`), transitioning to `rgba(20, 19, 18, 0.88)` with `backdrop-filter: blur(12px)` on scroll.

## 5. Component Stylings & Elevation
- **Reveal Animations:** Word-mask reveal (`.word-mask` / `.word-inner`) and fade-up (`.reveal-fade`) using `cubic-bezier(0.22, 1, 0.36, 1)`.
- Standardised interactive cards and buttons should maintain crisp contrast against `--stone-light` / `--paper` / `--obsidian`.

## 6. Do's and Don'ts
- **Do** keep all links, modals, and tooltips styled with the stone/obsidian/amber tokens.
- **Don't** add heavy drop-shadows where clean borders or surface contrast suffice.
