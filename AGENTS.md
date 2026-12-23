# Agent instructions

Before making any change to this website, read and follow [DESIGN_GUIDELINES.md](DESIGN_GUIDELINES.md).

## Source of truth
- Centralize contact and social details in `src/data/site.ts`.
- Do not invent addresses, phone numbers, email addresses, opening hours, experiences, events, testimonials or history.
- Hide unavailable contact fields and never display placeholder links.
- Use only authentic, owner-approved or directly authorised property media.
- Keep the implementation static, accessible and lightweight.

## Stack
- Astro with TypeScript
- Minimal vanilla TypeScript for interactions
- No backend or UI framework unless a genuinely interactive feature requires it

## Validation
Run `npm run build` after implementation changes. Check desktop and mobile layouts and preserve semantic HTML, keyboard navigation and reduced-motion behavior.
