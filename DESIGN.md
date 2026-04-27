# Design Brief

**Tone & Purpose:** Smart Resource Allocation System for NGOs. Trust-driven, clear, authoritative yet approachable—designed for non-technical NGO staff making mission-critical resource allocation decisions.

**Differentiation:** Clear hierarchy through color blocking and spacing instead of decoration. Strong visual zones (header, sidebar, content) with intentional surface treatments. No gradients or excessive animation. Data tables and cards are distinct, bordered components with soft shadows, not ghosted text on flat backgrounds.

## Color Palette (Light / Dark)

| Token | Light | Dark |
|-------|-------|------|
| **Primary** (Teal) | `0.58 0.15 190` | `0.62 0.14 190` |
| **Secondary** (Deep Slate) | `0.35 0.08 220` | `0.22 0.06 220` |
| **Accent** (Coral) | `0.62 0.22 30` | `0.68 0.24 30` |
| **Muted** (Neutral) | `0.92 0.01 200` | `0.2 0.03 215` |
| **Foreground** | `0.2 0 0` | `0.93 0 0` |
| **Background** | `0.98 0 0` | `0.12 0 0` |

**Chart Palette:** `chart-1` (teal), `chart-2` (coral), `chart-3` (green), `chart-4` (purple), `chart-5` (gold).

## Typography

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| **Display** | General Sans | 600 | Page titles, section headers |
| **Body** | General Sans | 400 | Body copy, form labels, table data |
| **Mono** | Geist Mono | 400 | Code blocks, data logs, IDs |

## Structural Zones

| Zone | Background | Border | Treatment |
|------|-----------|--------|-----------|
| **Header** | Primary (teal) | None | White text, bottom border, shadow-elevated |
| **Sidebar** | Secondary (slate) | Subtle top/bottom | White text, accent highlight on active |
| **Main Content** | Background (light/dark) | None | Clean, minimal |
| **Card / Modal** | Card (white/dark) | Border (subtle) | Rounded 8px, shadow-subtle, consistent spacing |
| **Data Table** | Card background | Header border | Striped rows (muted/40 alternate), left-align text |
| **CTA Button** | Accent (coral) | None | Rounded 6px, white text, hover state darkens |

## Spacing & Rhythm

- **Base unit:** 8px
- **Card padding:** 16px (2 units)
- **Compact density:** 12px (sidebar, compact lists)
- **Generous rhythm:** 24px, 32px (section separation, top-level spacing)

## Component Patterns

1. **Card** — Rounded border, soft shadow, consistent padding. Active/hover: subtle shadow lift + border-accent.
2. **Data Table** — Striped rows, left-aligned headers, compact cells. No vertical dividers.
3. **CTA Button** — Coral background, white text, rounded 6px. State: disabled=muted foreground, loading=fade.
4. **Form Input** — Light border, rounded 4px, focus: ring-primary.
5. **Badge** — Small rounded pill, muted background, teal/coral foreground as needed.
6. **Modal** — Centered overlay, card-outline, white bg, tight padding, clear close button.

## Motion & Interaction

- **Smooth transitions:** All interactive elements use `transition-smooth` (0.3s cubic-bezier).
- **No entrance animation** on page load.
- **Hover states:** Subtle shadow lift, border accent highlight, text color shift (darker/lighter per context).
- **Loading:** Pulse animation on data-fetch states. Disabled buttons fade to 50%.

## Constraints

- **No gradients** on backgrounds or text.
- **No decorative elements** (orbs, blurs, patterns).
- **No rounded corners** > 12px.
- **Accessibility first:** AA+ contrast in all light/dark contexts. Form labels always visible and associated with inputs.
- **Mobile-first design:** All components scale gracefully to sm/md/lg breakpoints.

## Signature Detail

**Sidebar + Dashboard Layout:** Strong left-aligned sidebar with slate background and teal accent for active item. Main content flows naturally below header with card-based grid layout. This structure immediately communicates role clarity and hierarchy — NGO staff know where they are and what they can do.

---

**Design System Status:** LOCKED. All design tokens live in `index.css` (OKLCH values). `tailwind.config.js` extends with custom shadows and animations. Components use semantic Tailwind classes only — no arbitrary color values or inline styles.
