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
1. **100svh Cinematic Hero + Single Clear Docked CTA:** Full-viewport moody sanctuary portrait with GPU scroll depth, concrete club subtitle, and minimal headline (`APAGA EL RUIDO. VUELVE A TI.`) anchored by an edge-to-edge vinotinto dock (`RESERVAR PRIMERA VISITA`).
2. **Interactive Sanctuary Stage & Mobile Snap Filmstrip:** Split architectural index + single blur-crossfading stage on desktop (`AnimatePresence mode="popLayout"`), paired with a synchronized pill bar + horizontal `scroll-snap` filmstrip on mobile and one decisive context-specific CTA per experience.
3. **Combination Curator & Quiet `+` Visit Combiner:** Grounded goal selector ("¿Qué te pide el cuerpo hoy?") with a single primary booking button, while Spa & Schedule rows offer one clear primary action plus a subtle circular `+` icon toggle that feeds the safe-area floating tray with a micro-pulse count.
4. **First-Visit Guide, 4.7 Google Maps Bar & Member Voices:** Two-column architectural split combining verified `4.7` Google Maps rating deep link, concrete Valencian member quotes, operating hours strip, and hairline logistics accordion (trial classes, grip socks, Calle Manzana 7 parking, SimplyBook vs. WhatsApp).
5. **Compact Editorial Mosaic + Architectural Lightbox & Valencia Dark Map (`src/components/ValenciaMap.jsx`):** Single-viewport asymmetric real-photo mosaic (horizontal snap strip on mobile) with on-demand fullscreen lightbox, leading into the custom OpenStreetMap road network of Norte de Valencia (`La Viña`, `El Viñedo`, `Guaparo`, `Prebo`, `El Parral`).
