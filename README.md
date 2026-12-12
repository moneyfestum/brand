# @moneyfestum/brand

One place for Moneyfestum's logos, colours and design tokens. The platform
(Next.js) and the mobile app (Expo) both install this repo, so a colour change
here reaches both.

Rationale and usage rules live in [BRAND.md](BRAND.md).

## What's inside

| Path                   | What                                                                 |
| ---------------------- | -------------------------------------------------------------------- |
| `tokens/tokens.json`   | **Source of truth.** Colours (light + dark), radius, spacing, fonts, easing. |
| `dist/tokens.css`      | Generated CSS custom properties. Same variable names the platform already uses. |
| `dist/index.js` + `.d.ts` | Generated JS/TS tokens (camelCase), for React Native and charts.  |
| `logos/symbol/`        | The mark alone: green, black, white; trimmed and square (512/192/32 px). |
| `logos/wordmark/`      | Mark + "Moneyfestum": green, black (for light backgrounds), white (for dark). |
| `logos/source/`        | Untouched originals and the concept sheet. Not shipped in the package. |

## Install

The repo is public, so no token is needed (locally, on Vercel or on EAS).
Pin a tag:

```sh
npm install github:moneyfestum/brand#v0.1.0
```

## Use it in the platform (Next.js + Tailwind v4)

```css
/* app/globals.css */
@import "tailwindcss";
@import "@moneyfestum/brand/tokens.css";

@theme inline {
  --color-brand: var(--brand);
  /* …the existing @theme mapping stays as it is */
}
```

Then delete the local `:root` / dark colour blocks: the import provides them.

Logos: copy what the app serves from `node_modules/@moneyfestum/brand/logos/…`
into `public/`, or import them (`import logo from "@moneyfestum/brand/logos/symbol/symbol-green.png"`).

## Use it in mobile (Expo / React Native)

```ts
import { colors, radius, space } from '@moneyfestum/brand';

const light = colors.light; // { background, surface, foreground, brand, statusGood, … }
const logo = require('@moneyfestum/brand/logos/symbol/symbol-green.png');
```

## Changing something

1. Edit `tokens/tokens.json` (or add files under `logos/`).
2. `npm run build`, then commit `dist/` too. CI fails if it is stale.
3. Tag a release (`git tag v0.2.0 && git push --tags`) and bump the tag in each app.

Before adding a chart series colour, re-run the palette validator described in
BRAND.md.
