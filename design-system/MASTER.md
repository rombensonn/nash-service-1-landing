# UI UX PRO MAX Master Design System

Project: Nash Service 1 landing
Product type: local auto service and tire repair landing page
Audience: car owners in Dolgoprudny who need fast, trustworthy booking and clear service information
Stack: Next.js 16, React 19, Tailwind CSS 4, Framer Motion, Lucide React

This file is the project-local integration of the `ui-ux-pro-max` skill. The global skill package in `C:\Users\rombenson\.codex\skills\ui-ux-pro-max` contains the workflow rules, but its `scripts` and `data` entries point to missing source paths. Until those upstream assets are restored, this project uses this file as the source of truth for UI and UX work.

## Design Direction

Use a modern, service-business interface: clean, precise, confident, and conversion-focused. The site should feel like a well-run workshop: practical, transparent, fast to scan, and trustworthy.

The visual language is "precision garage": light operational surfaces, dark graphite contrast zones, amber action color, restrained blue for navigation and focus, and real service imagery as the first-viewport signal. Avoid decorative spectacle, oversized marketing fluff, and one-note dark blue or beige palettes.

## Product Principles

- The primary job is booking a service visit or starting a phone/WhatsApp conversation.
- The page must answer three questions quickly: what services are available, whether the service is trustworthy, and how to book.
- Mobile users are likely in a hurry. Keep phone, WhatsApp, route, and booking actions easy to reach.
- Pricing and process should reduce anxiety: explain that final cost is agreed before work starts.
- Forms should be short, legible, and forgiving. Every required field must have a visible label and clear error.

## Color Tokens

Use semantic tokens in CSS first, then utility classes. Do not scatter unrelated raw hex values through components.

- Background: `#f6f8fb`
- Surface: `#ffffff`
- Surface muted: `#eef3f8`
- Ink: `#101827`
- Graphite: `#111827`
- Steel: `#334155`
- Muted text: `#64748b`
- Line: `#d7e0ea`
- Primary action amber: `#f4c430`
- Primary action hover: `#ffd95a`
- Operational blue: `#2563eb`
- Success: `#15803d`
- Danger: `#b91c1c`

Contrast rules:

- Body text on light surfaces must meet WCAG AA, minimum 4.5:1.
- Secondary text must remain readable, minimum 3:1 for large text and preferably 4.5:1 for normal text.
- Amber buttons must use dark text, not white text.
- Blue links and focus states must be visible on white and muted surfaces.

## Typography

Use Inter, already configured in `app/layout.tsx`. Keep letter spacing at `0`; do not use negative tracking.

- H1: bold, compact, direct. Mobile `text-3xl`, desktop up to `text-6xl` only in the hero.
- H2: `text-3xl` to `text-4xl`, never hero-scale inside compact panels.
- Body: 16px minimum, line-height 1.5 to 1.75.
- Labels: 14px, 700 weight.
- Prices and metrics: tabular figures where helpful.
- Avoid uppercase for long text; use it only for short section kickers.

## Layout

- Use mobile-first layouts and scale up at 768px, 1024px, and wide desktop.
- Main content width should stay within the existing `--layout-max` and `--layout-gutter`.
- Cards keep radius at 8px or less.
- Do not put cards inside other cards.
- Page sections should be full-width bands or unframed layouts with constrained inner content.
- Keep fixed mobile CTA from covering content by preserving bottom safe area.
- Stable dimensions are required for boards, cards, buttons, tabular rows, and media blocks.
- No horizontal scroll on 375px mobile.

## Imagery

The first viewport must show the actual service/business context, not abstract gradients. Use real or generated bitmap imagery from `public/images` where available. Avoid dark, blurred, overly cropped, or stock-like imagery when the visitor needs to understand the place or service.

Hero imagery should support the brand and offer in the first viewport. Text can overlay the image or sit in a high-contrast hero band, but the hero should not become a generic gradient.

## Components

### Header

- Keep navigation predictable and compact.
- Phone and route actions must be obvious on desktop.
- Mobile menu touch target minimum: 44px by 44px.
- Header must not obscure anchor targets; preserve scroll padding.

### Buttons

- One primary CTA per section.
- Primary action uses amber with dark text.
- Secondary actions use bordered or dark styles depending on background.
- Buttons must be at least 48px tall.
- Hover, focus, disabled, and loading states must be visible.
- Use Lucide icons when an icon helps recognition; no emoji structural icons.

### Lead Form

- Visible label for every input.
- Required fields marked with an asterisk plus screen-reader text.
- Error appears under the relevant field.
- Submit button shows loading state and disables repeated submissions.
- Success/error feedback uses `role="status"` or `role="alert"` and `aria-live`.
- Keep consent copy readable and visually subordinate.
- The form can be visually modernized, but must not add friction before phone and service choice.

### Service Cards

- Cards should be scan-friendly: icon, short title, one concise paragraph, clear next action when useful.
- Do not create decorative card grids that bury booking actions.
- Use consistent icon size and stroke style.

### Pricing

- Use dense, table-like layout on desktop for comparison.
- Use stable stacked rows on mobile.
- Prices must use tabular numbers.
- The disclaimer stays near the price table.

### FAQ

- Details/summary pattern is acceptable.
- Replace symbolic glyphs with Lucide icons when redesigning.
- Summary rows need clear focus state and 44px+ height.

### Motion

- Use motion to clarify entrance and interaction, not as decoration.
- Default durations: 150-300ms for interaction, up to 400ms for section entrance.
- Animate transform and opacity, not width/height/top/left.
- Always respect reduced motion.

## Accessibility Checklist

- Keyboard navigation reaches all actions in visual order.
- Focus ring is visible on links, buttons, summary rows, inputs, and custom controls.
- Touch targets are at least 44px, preferably 48px.
- Images have useful alt text when meaningful.
- Color is not the only status indicator.
- Form errors are announced and placed near fields.
- Skip link remains available.
- Mobile fixed CTA does not trap or hide content.

## Implementation Workflow

Before UI changes:

1. Read this file.
2. Read `design-system/pages/home.md` for page-specific rules.
3. Run `pnpm ux:check`.
4. Make scoped changes to components and CSS tokens.

After UI changes:

1. Run `pnpm lint`.
2. Run `pnpm test`.
3. Run `pnpm build` if layout or component behavior changed materially.
4. Verify desktop and mobile screenshots in a browser.
5. Check 375px width for horizontal scroll, text overflow, and fixed CTA overlap.

## Anti-Patterns

- Generic gradient hero with no service signal.
- Overlarge marketing sections that delay the first booking action.
- Nested cards and decorative card-heavy layouts.
- One-color palette dominated by slate/blue, beige, brown, or purple.
- Placeholder-only form labels.
- Emoji as icons.
- Negative letter spacing.
- Text that only fits at one viewport size.
- Low-contrast gray text on muted backgrounds.
