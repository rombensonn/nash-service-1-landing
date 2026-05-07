# Home Page UI UX PRO MAX Rules

This file overrides `design-system/MASTER.md` for the one-page landing route `/`.

## Page Goal

Move visitors from "I need service" to one of three actions:

- call the service,
- write on WhatsApp,
- submit a lead form.

The redesign should make those actions feel obvious without making the page look loud or desperate.

## First Viewport

- Brand/service must be clear immediately: "Наш Сервис № 1", auto service, tire repair, Dolgoprudny.
- Hero should include real workshop or car-service imagery from `public/images`.
- Primary CTA: booking form or anchor to form.
- Secondary CTAs: phone and WhatsApp.
- Keep rating, review count, schedule, and address visible as trust chips.
- On mobile, the first screen should still hint at the next section.

## Section Order

Keep the existing commercial flow unless there is a clear reason to move content:

1. Header and hero with lead form.
2. Quick choice between tire service and auto service.
3. Service scenarios.
4. Tire section with form.
5. Auto service section with form.
6. Prices.
7. Why choose us.
8. Reviews.
9. Booking process.
10. Brands.
11. FAQ.
12. Contacts and map.
13. Final CTA.

## Visual Priorities

- Reduce visual noise in large content sections.
- Convert repeated lists into tighter, more scannable modules.
- Keep the page practical: service details, trust, prices, process, route.
- Use icons as functional wayfinding, not decoration.
- Keep cards flat enough for a service business; avoid playful or luxury styling.

## Form Placement

There can be multiple forms, but they should not all compete visually. Hero and final form are primary; tire and service forms should feel like contextual booking blocks.

## Mobile Rules

- Sticky bottom CTA remains useful and compact.
- Do not place long button text in the sticky mobile bar.
- Keep card grids single column and avoid excessive vertical padding.
- Forms should fit comfortably on 375px width.

## Validation Before Delivery

For this page, final UI review must include:

- 375px mobile screenshot.
- 1440px desktop screenshot.
- Header, hero, at least one form, prices, FAQ, contacts, and sticky mobile CTA.
- No text overlap or horizontal scroll.
- Booking form still posts to `/api/lead`.
