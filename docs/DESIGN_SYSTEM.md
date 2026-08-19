# Design system

The approved Aureum references in `docs/design-reference/` are the visual source of truth. Framework7 uses the iOS interaction model; SetBet's component styling is deliberately custom.

## Foundations

- Typography: Inter, with 400–800 weights. Use a compact mono face only for IDs and system metadata.
- Dark mode: near-black base (`#0A0A0A`) with a faint top gold radial glow and translucent graphite surfaces.
- Light mode: ivory base (`#F8F4E9`) with a soft champagne gradient and frosted-white surfaces.
- Gold is a three-stop metallic gradient (`#F6DF91 → #F2C94C → #9A6510`) with `#171205` text on top.
- Semantic feedback: success `#3FCB86`, danger `#E8615F`, and muted/pending blue-grey. Never use feedback colors as primary decoration.
- Spacing is tokenized from 4 to 32 px. Core controls are 38, 40, 48, or 52 px tall.
- Surface radii are 11–24 px; pills use the radius-pill token. Key cards use 20–24 px.
- Glass surfaces use 20–24 px blur, subtle theme-aware borders, and the centralized `--sb-shadow` recipe.

## Component rules

- Use `AppHeader` for the compact menu / brand / wallet / profile pattern.
- Use `GlassCard` for card surfaces; use `elevated` only for a hierarchy break such as balance or featured content.
- Use `AppButton` variants rather than bespoke action styling. Gold is the primary action; glass is secondary; danger is outline-only.
- Use `SegmentedControl`, `StatusPill`, `GameMenuTile`, and `NavigationDock` for their corresponding repeated patterns.
- All visual values must come from `tokens.css` or `themes.css`; component CSS must consume the semantic variables.
- Use Lucide React for icons. Keep line icons at 1.8–2.5 px stroke and avoid mixed icon systems.
- Keep layouts portrait-first, with 16 px side gutters and iOS safe-area offsets. The dock floats above the safe area.

The live component preview is available at `/design-system/`.
