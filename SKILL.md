---
name: acta-design
description: Use this skill to generate well-branded interfaces and assets for Mikael Ribeiro's portfolio and blog (Acta design system), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for protoyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Three rules in this system are absolute and override any default you might reach for:

1. **No em dashes in copy, under any condition.** Use a comma, a period, a colon, or "and".
2. **No serifed fonts.** Familjen Grotesk 700 for display and headings, through the tokens in `tokens/display.css`. Never Bricolage Grotesque, which AI tools overuse, nor Commissioner, which Familjen replaced on 2026-12-25. Roboto for body and UI, JetBrains Mono for code and metadata. Poppins only for the AI agent's name label.
3. **Code is always JetBrains Mono 600 with ligatures, always Dracula, always in a dark card with window chrome**, and it never adopts the page theme.
