# BÊKA — Design System

## Visual World
Candlelit architectural sanctuary for women in Valencia. Refuses both loud gym aggression and pastel "girly" spa clichés in favor of silent dark cinema, full-bleed photography, warm travertine stone relief, and geometric architectural typography drawn from BÊKA's real `3ĒKA` building signage.

## Color Tokens
- `--bg-obsidian`: `#110b0c` — primary dark architectural canvas
- `--bg-espresso`: `#191213` — secondary dark studio surface
- `--bg-wine`: `#68141f` — BÊKA signature vinotinto (docked hero action bar, active pills, map pin core)
- `--bg-wine-deep`: `#460c14` — architectural closing footer ground
- `--bg-travertine`: `#ece3d8` — warm stone daylight passage for Spa & Aesthetic Tech rituals
- `--text-silk`: `#f4ede4` — primary warm silk foreground on dark grounds
- `--text-rose-tint`: `#dfc7b0` — warm champagne travertine accent (non-pink, architectural)
- `--text-warm-muted`: `#b7aba1` — secondary body copy on dark grounds
- `--text-dark`: `#191213` — primary ink on travertine stone

## Typography
- **Wordmark:** Custom vector `3ĒKA` (`src/components/BekaWordmark.jsx`) matching the open-`3`, macron-`Ē`, geometric `K`, and rounded-arch `A` of the physical building sign.
- **Display (`--font-display`):** `Unbounded` (`600–800`, tracking `-0.025em` to `-0.03em`) — wide rounded geometric architecture.
- **Body (`--font-body`):** `Manrope` (`300–700`, `tabular-nums` on times and durations).

## Signature Components
1. **Full-Bleed Poster Architecture (`100svh` Hero + `88svh` Chapters):** Every visual chapter uses edge-to-edge background photography with concise typography and pill controls set directly inside the image—eliminating side-by-side text+image clutter and scroll fatigue.
2. **Translucent iOS 26 Liquid Glass Floating Island (`beka-glass-island`):** Persistent refractive glass capsule (`backdrop-filter: blur(22px) saturate(190%)`) giving instant 1-thumb access to *Horarios*, *Spa*, *Planes*, *Mapa*, and *Reservar*.
3. **Hidden On-Demand Swipeable Utility Sheet (`beka-sheet`):** Keeps dense operational content (6-day today-aware class schedule, filterable cabin protocols, first-visit FAQs, hours, and member quotes) hidden by default and reveals it instantaneously via a 1:1 finger-tracked bottom sheet triggered from either the Liquid Glass Island or the top navigation bar.
4. **Custom Georeferenced Valencia Dark Map (`src/components/ValenciaMap.jsx`):** Real OpenStreetMap road network of Norte de Valencia (`La Viña`, `El Viñedo`, `Guaparo`, `Prebo`, `El Parral`) with pulsing vinotinto/champagne beacon and direct Google Maps deep link.
