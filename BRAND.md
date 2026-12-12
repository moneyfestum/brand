# Moneyfestum brand

The rules behind the values in `tokens/tokens.json`. Read this before
designing a screen, chart or anything with the logo on it, on web or mobile.

## Personality

**Numbers first, calm, forward-looking, guideline-not-gospel.**

- **Calm over flashy.** No neon fintech gradients. Money is high-stakes, so the
  UI should feel like a trustworthy instrument, not a trading app.
- **Neutral by default, colour with intent.** Status colours are reserved and
  never used as decoration. A red number means "needs attention", not "this
  button is exciting".
- **Growth reads as moving forward, not as alarm.** The brand green leans into
  "accumulating", which is what the mark (a rising line that sprouts) says too.
- **Guidelines stay visually soft.** 50/30/20 bands and FI progress are targets,
  not pass/fail. Keep strong status colour for states someone should act on
  (overdrawn, no emergency fund, high-interest debt).

## Logo

| Asset                         | Use on                                  |
| ----------------------------- | --------------------------------------- |
| `wordmark/wordmark-green.png` | Light backgrounds, when colour is the point |
| `wordmark/wordmark-black.png` | Light backgrounds (default)             |
| `wordmark/wordmark-white.png` | Dark backgrounds                        |
| `symbol/symbol-green.png`     | The mark on its own, any background with enough contrast |
| `symbol/symbol-black.png`, `symbol-white.png` | One-colour contexts (print, Android monochrome icon, watermarks) |
| `symbol/symbol-green-{512,192,32}.png` | Square: app icons, favicons, avatars |

- Keep clear space around the logo at least the height of the three sprouts.
- Don't recolour the mark outside green, black or white. Don't stretch it,
  rotate it, add shadows or put it on a busy photo.
- The wordmark is artwork. Don't retype "Moneyfestum" in the UI font to fake it.
- Logo green is `#1baf7a`. It is too light for small green text on light
  backgrounds (2.7:1), which is why UI text uses `brand` (`#137c56`) instead.

All logos are raster PNGs traced from the concept sheet in `logos/source/`.
**To do:** get a vector (SVG) master drawn. Every size above should then be
exported from that master.

## Colour

### Neutrals and brand

| Token                   | Light     | Dark      | Used for                       |
| ----------------------- | --------- | --------- | ------------------------------ |
| `background`            | `#f9f9f7` | `#0d0d0d` | Page                           |
| `surface`               | `#fcfcfb` | `#1a1a19` | Cards, sheets                  |
| `surface-alt`           | `#f2f1ec` | `#242422` | Inset rows, chips, pressed states |
| `foreground`            | `#0b0b0b` | `#ffffff` | Primary text                   |
| `foreground-secondary`  | `#52514e` | `#c3c2b7` | Secondary text                 |
| `foreground-muted`      | `#898781` | `#898781` | Axis labels, hints             |
| `border`                | `#e1e0d9` | `#2c2c2a` | Hairlines                      |
| `axis`                  | `#c3c2b7` | `#383835` | Chart baselines                |
| `brand`                 | `#137c56` | `#199e70` | Green text, icons, focus rings (≥ 4.5:1) |
| `brand-fill`            | `#137c56` | `#137c56` | Solid fills under white text (5.2:1) |
| `on-brand`              | `#ffffff` | `#0d0d0d` | Text on a `brand` fill (dark `brand` is too light for white text) |
| `on-brand-fill`         | `#ffffff` | `#ffffff` | Text on `brand-fill`           |

### Status (fixed, never reused as a series colour)

| Token             | Hex       | Meaning                                          |
| ----------------- | --------- | ------------------------------------------------ |
| `status-good`     | `#0ca30c` | Strong / on track                                |
| `status-warning`  | `#fab219` | Below guideline, worth a look                    |
| `status-serious`  | `#ec835a` | Needs attention                                  |
| `status-critical` | `#d03b3b` | Overdrawn, no emergency fund, high-interest debt |

Always pair status colour with an icon and a label, never colour alone.
Warning and serious sit below 3:1 on light backgrounds by design.

### Text-safe status (numbers and words)

The status fills above are for dots, bars and badges. When the colour *is* the
text (a gain, a loss, an overdue amount), use these. They reach 4.5:1 on
`background`, `surface` and `surface-alt` in their mode.

| Token      | Light     | Dark      | Used for                    |
| ---------- | --------- | --------- | --------------------------- |
| `positive` | `#0a7d0a` | `#0ca30c` | Gains, money in, on track   |
| `negative` | `#b8312f` | `#ff8a7e` | Losses, money out, overdue  |
| `caution`  | `#94600a` | `#fab219` | Warnings worth a look       |

Muted text that people must read uses `foreground-secondary`.
`foreground-muted` (3.4:1 on light) is for axis labels and decoration only.

### Chart series (fixed order, never cycled or reshuffled per chart)

| Slot | Light     | Dark      | Assigned to                         |
| ---- | --------- | --------- | ----------------------------------- |
| 1    | `#2a78d6` | `#3987e5` | Needs · Contributed (baseline)      |
| 2    | `#eb6834` | `#d95926` | Wants                               |
| 3    | `#1baf7a` | `#199e70` | Savings · Investment growth (brand) |
| 4    | `#eda100` | `#c98500` | Reserve, at most 4 series before faceting |

Slots 3 and 4 sit under 3:1 on light surfaces: ship direct labels or a table
view with any chart that uses them.

The categorical and status sets come from the dataviz skill's validated
reference palette. Before adding a series colour, re-run:

```
node scripts/validate_palette.js \
  "#2a78d6,#eb6834,#1baf7a,#eda100" --mode light
```

### Extra app themes

Mobile also offers pure black (OLED) and pure white themes. Those derive from
these tokens in the app (neutrals swapped for `#000`/`#fff` greys, status and
series unchanged) rather than being separate brand palettes.

## Type

Geist (sans) for everything in the UI, Geist Mono for code and IDs. No serif or
display face. Big standalone numbers use proportional figures. `tabular-nums`
is only for numbers that must line up in a column.

## Shape and motion

- Radius: 6 / 8 / 12 / 16 px, full for pills. Cards use 16, inputs 8, buttons full.
- Spacing scale: 4 / 8 / 16 / 24 / 32.
- Easing: `settle` `cubic-bezier(0.16, 1, 0.3, 1)` for arrivals, `exit`
  `cubic-bezier(0.4, 0, 1, 1)` for leaving. Feedback ~120 ms, state ~200 ms,
  page ~300 ms.
