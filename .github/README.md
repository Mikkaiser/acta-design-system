<img src="images/cover.png" alt="Acta: the design system behind mikkaiser.com" width="100%">

# Acta

**Acta** is the design system behind [mikkaiser.com](https://mikkaiser.com), the portfolio and blog of Mikael Ribeiro (Mikkaiser), a senior software developer in Abu Dhabi. The name is Latin for "things done", after the *acta diurna*, Rome's daily public record of what actually happened. It is monochrome and text-led: every piece of content is a dated record of work that shipped, and a sticky rail carries the name, the map and the contact.

It ships as 11 React components styled entirely with CSS custom properties: no provider, no theme object, no class vocabulary. The same system is synced to Claude Design, so the design agent there builds with these exact components.

**[Documentation site](https://mikkaiser.github.io/acta-design-system/)** · [See it live on mikkaiser.com](https://mikkaiser.com) · [Brand book](../readme.md) · [Tokens](../tokens) · [Components](../components)

## Type

Four families, in the hierarchy of mikkaiser.com. Familjen Grotesk names things, Roboto is what you read, JetBrains Mono is anything countable.

Familjen Grotesk replaced Commissioner on 2026-12-25, for more personality. It lives in one file, [`display-font.json`](../display-font.json), and the sites that install Acta follow it: see [Changing the display font](../readme.md#changing-the-display-font).

<img src="images/type.png" alt="Type hierarchy: Familjen Grotesk 700 display and headings, Roboto text, JetBrains Mono labels and numerals, Poppins for the agent name" width="100%">

| Tier | Family | Use |
| --- | --- | --- |
| Display | Familjen Grotesk 700, `-0.035em` | Hero (up to 64px), closing statements (49px), page titles (39px), footer brand |
| Headings | Familjen Grotesk 700, `-0.015em` | Dialogs 25px, cards 22px, rows 21px, the name in the header 16px |
| Text | Roboto 400, buttons at 500 | Lead 20px, body 15px, small 13px, section eyebrows 10px caps |
| Mono | JetBrains Mono 400 and 600 | Labels, dates, stats, and every line of code |
| Accent | Poppins 600 | The AI agent's name label, nothing else |

## Colour

Strictly monochrome: ten neutrals and one signal. Hierarchy comes from weight, size and a single background step, never from hue. Dark is the default; put `data-theme="light"` on the page to invert it.

<img src="images/colors.png" alt="Colour tokens in dark and light themes" width="100%">

`--signal` exists for field errors only. Every text pair clears WCAG AA in both themes.

## Components

<img src="images/components.png" alt="SectionHead, EntryRow, Button, Tag, Field, TocList and CodeSnap rendered in the dark theme" width="100%">

| Component | What it is for |
| --- | --- |
| [`SectionHead`](../components/core/SectionHead.prompt.md) | Opens every section. The only 1px ink rule in the system |
| [`EntryRow`](../components/content/EntryRow.prompt.md) | One item of work or writing, dated, in a hairline-divided set |
| [`Button`](../components/core/Button.prompt.md) | Primary ink fill, secondary outline, ghost underline |
| [`Tag`](../components/core/Tag.prompt.md) | Stack items, categories and filters. Mono, uppercase |
| [`Field`](../components/forms/Field.prompt.md) | Every text input, with its own label, helper and error line |
| [`TocList`](../components/navigation/TocList.prompt.md) | Table of contents for articles with three or more headings |
| [`CodeSnap`](../components/content/CodeSnap.prompt.md) and `Syn` | Every code block: Dracula colours, window chrome, never themed |
| [`Avatar`](../components/content/Avatar.prompt.md) | Portraits, grayscale until hover |
| [`Figure`](../components/content/Figure.prompt.md) and `MoodImage` | Evidence photos in colour with a caption, or one grayscale mood image per page |

## Photography

Photography is the one place Acta meets colour, so the treatment depends on the job the image does.

<img src="images/photos.jpg" alt="Photography tiers: grayscale avatar, full-colour framed evidence figure, grayscale mood image" width="100%">

## Rules that never bend

1. No serif fonts, and nothing outside the four families.
2. Code is always `CodeSnap`: JetBrains Mono 600 with ligatures, Dracula, a dark card. It never takes the page theme.
3. No gradients, patterns, transparency, blur or shadows. Depth is one background step.
4. No icon set. Inline Unicode only: `↗` external, `↓` in-page, `·` between metadata.
5. Sentence case everywhere. Uppercase only inside `SectionHead`, `Tag` and mono labels.

The [brand book](../readme.md) has the full reasoning: voice, spacing, motion, layout and imagery.

## Using it

The package entry imports `styles.css` itself, so tokens and fonts arrive with the first component you import. React 18 or later is a peer dependency, and the components are plain JSX, so your bundler needs to compile this package (for example `transpilePackages` in Next.js).

```bash
npm install github:Mikkaiser/acta-design-system
```

```jsx
import { SectionHead, EntryRow, Button } from 'acta-design-system';

export function SelectedWork() {
  return (
    <section>
      <SectionHead label="Selected work" meta="Four of eleven" />
      <div style={{ borderTop: 'var(--hairline) solid var(--rule)' }}>
        <EntryRow date="2025" kicker="ADVETI" title="Student Management Platform"
          summary="Training tracking and reporting for Emirates Skills competitors. Next.js and MariaDB." />
        <EntryRow date="03·26" duration="8 min" title="Clean architecture in a government codebase"
          summary="What survives contact with a ten-year-old Oracle schema." />
      </div>
      <Button variant="ghost" href="/work">All work ↓</Button>
    </section>
  );
}
```

Style your own layout with the tokens (`var(--bg)`, `var(--space-6)`, `var(--font-display)`), never with literal colours or sizes.

## Repository

| Path | What it holds |
| --- | --- |
| `styles.css` | The entry stylesheet: Google Fonts and every token file |
| `tokens/` | Colours, typography, spacing, code colours, motion, base resets |
| `components/` | The components, each with `.jsx`, `.d.ts` and a `.prompt.md` usage guide |
| `guidelines/` | Foundation specimen cards shown in Claude Design |
| `assets/` | Owner photography |
| `.design-sync/` | Config, notes and previews for syncing to Claude Design |
| `site/` | The documentation site, pre-rendered from the real components and deployed to GitHub Pages |
| `.github/readme-images/` | The page and script that render the images in this README |

To refresh the images after a change, run a Claude Design sync build (it produces `ds-bundle/`), then `node .github/readme-images/render.mjs`.
