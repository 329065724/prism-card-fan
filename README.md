# PRISM Card Fan

A Remotion recreation of the "Looksrare NFT Cards" motion piece: a deck of tall trading cards bursts into a fan, drifts, sweeps counter-clockwise, and settles into a diagonal stack that fills the frame.

All artwork, characters, names and branding are fictional (the PRISM collectible series) and drawn entirely with code — no external images or footage.

## Output

| Property | Value |
| --- | --- |
| Resolution | 960 × 720 |
| Frame rate | 30 fps |
| Duration | 232 frames / 7.733 s |
| Composition | `CardFan` |
| Cards | 14 |
| Background | `#050505` |

Rendered file: `out/CardFan.mp4` (H.264, no audio).

## Motion breakdown

| Time | Phase |
| --- | --- |
| 0.0 – 0.3 s | Tight deck enters at the top-left, tilted +30°, front card closest to camera |
| 0.3 – 0.5 s | Deck explodes into a full fan: 14 cards spread along a descending-right diagonal |
| 0.5 – 3.5 s | Hold / drift: row angle ≈ +20°, bowed downward at both ends, cards tilt slightly counter-clockwise, gentle scale breathing |
| 3.5 – 4.5 s | Fast counter-clockwise sweep: the row pivots through horizontal into a rising-right diagonal |
| 4.5 – 7.7 s | Cards stack into a diagonal cascade (bottom-left → top-right), rotateX up to 54° for the grazing keystone look, then settle |

## How it works

Each frame is a pure function of `useCurrentFrame()` — no CSS animations, timers or randomness, so renders are deterministic.

The layout is not a rigid group transform. Every card gets its own position along the fan angle:

```text
x = cx + o · L · cos(φ)
y = cy + o · L · sin(φ) + sag · |o|^1.75
rz = rz0 + o · fan
scale = S · (1 + k · o / 6.5)
```

where `o = i − 13/2` is the card index offset. A keyframe table in `src/Fan.tsx` stores `{S, L, φ, cx, cy, rz, rx, fan, sag, k}` for twelve points on the timeline; values are eased with `easeInOut` between keys. Each card is placed with

```text
translate(-50%, -50%) rotateZ(rz) rotateX(rx) scale(s)
```

inside a `perspective: 1100px` container, with z-index stacking so later cards overlap earlier ones. Adding `rotateX` per card — rather than rotating a rigid block — reproduces the reference's keystone effect: the row can swing from +20° to −36° while every card's text stays nearly horizontal.

Every card carries seven stacked backing layers (white → teal-tinted edge), a 1/1 pill, a PRISM logo pill, a collection tag, a two-line name, a trait line and a footer bar. The 14 characters are SVG primitives in `src/art.tsx` (viewBox 160 × 190) — heads, visors, ears and shoulders on low-poly shard backgrounds.

## Project structure

```text
src/
  Root.tsx     composition declaration (960×720, 30 fps, 232 frames)
  Fan.tsx      timeline keyframes + per-card layout math
  card.tsx     card face, stacked edges, logo
  art.tsx      14 code-drawn avatars
  data.ts      14 fictional card definitions
  theme.ts     palette, easing helpers
  fonts.tsx    FontGate (FontFace + delayRender, 9 s fallback)
public/fonts/  Inter 400–800 (SIL OFL, license included)
```

## Commands

```bash
npm install
npm run studio        # live preview
npm run compositions  # list compositions
npm run still         # render one frame (out/frame.png)
npm run render        # out/CardFan.mp4
npm run typecheck
```

Single still at an arbitrary frame:

```bash
npx remotion still src/index.ts CardFan out/frame_120.png --frame=120
```

## Remixing

- Change the cast: edit `src/data.ts` (name, tag, trait, palette, avatar kind).
- Change card visuals: `src/card.tsx` (sizes, typography, pills, footer).
- Change choreography: the `KEY` table in `src/Fan.tsx` — tweak `phi` for row angle, `L` for spacing, `sag` for the downward bow, `rx` for the grazing tilt, `k` for front/back scale skew.
- Change branding: `src/theme.ts` (`BRAND`, `BRAND_ICON`).

## License

Code released under the MIT License (see `LICENSE`). Inter is licensed under the SIL Open Font License (see `public/fonts/LICENSE-Inter.txt`). Remotion is licensed separately — see https://remotion.dev/license.
