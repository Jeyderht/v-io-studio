# V-IO Studio web — Design System 2.7 "Signal"

All the web styling lives in `style.css`, organised into 16 numbered blocks.
The 17 `:root` blocks and the 2.0/2.1… override layers from 2.6 were replaced by
one set of tokens (168 KB → ~80 KB, `!important` 25 → 13 functional cases).

## Tokens
- **Brand:** `--brand #003ED8` (official, unchanged). `--brand-ink` is used for text
  (`#003ED8` light / `#8AA8FF` dark); `--brand-soft` and `--brand-line` for states.
- **Neutrals:** `--bg`, `--surface`, `--surface-2/3`, `--ink`, `--ink-2`, `--muted`,
  `--faint`, `--line/-2/-3`. Light and dark modes only redefine these.
- **Type:** Inter (text, with `cv11 ss03`), Inter Tight (headings), Geist Mono
  (labels, versions, data). Scale `--t-xs…--t-h1`.
- **Shape:** radii `--r-xs 6` → `--r-2xl 28`. **Motion:** `--ease`, `--ease-out`,
  `--ease-spring`, `--dur-1/2/3`.

## Signature elements
- Numbered section index (`01 — MASTER SERIES`) via CSS counters, two-column
  editorial headings.
- Diamond endpoints on separators; a field of vertical "slices" behind the hero.
- **PRO:** a single light travelling along the edge (`@property --vio-angle`),
  only on the PRO CTA and the recommended plan; sheen on PRO badges when revealed.
- Realistic mockups: aluminium laptop, tablet with titanium edge, and V-IO Remote
  running inside a phone body.

## Behaviour (JS untouched except `vio-motion.js`)
`vio-motion.js` pre-hides blocks that load below the fold (`.vio-await`) and
reveals them once — no flicker on visible content. Everything respects
`prefers-reduced-motion`.
