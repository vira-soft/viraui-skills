# Gestures

Direct manipulation: while pointer is down, the UI **is** the finger; on lift, settle with tokens. Prefer shipped `@viraui/react` overlays (`Dialog.Sheet`, Popover/Menu sheets — see **viraui-design** composition + specs) over hand-rolled drawers. Do not default to a JS animation library. Duration/easing for non-track settle: [speed.md](speed.md) / [timing.md](timing.md). Whether to animate: [principles.md](principles.md). Interrupt rules: [interrupt.md](interrupt.md).

## Checklist

| Phase                | Rule                                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Track (pointer down) | Position **1:1** — no easing, no duration, no spring. `transition-duration: 0s` (or swipe-strength var at `0`) while dragging                          |
| Release (pointer up) | Settle with `--duration-*` + `--easing-*` (or WAAPI from foundation nested). Exit shorter than enter                                                   |
| Dismiss              | Distance **or** velocity — a fast flick over short travel still dismisses; velocity-aware settle; snap-back under threshold is fast exit bias          |
| Linked values        | Overlay opacity / backdrop scale derive from drag progress — one source of truth                                                                       |
| Interrupt            | User can catch mid-close and drag back — prefer transitions / retargetable motion over `@keyframes` on gesture surfaces ([interrupt.md](interrupt.md)) |
| Spatial              | Dismiss along the same axis the surface entered                                                                                                        |

## Defaults

| Situation                 | Default                                                                                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product sheet / drawer    | Compose Vira overlay parts; open specs before inventing drag chrome                                                                                                       |
| Small floating panel      | Shorter travel tokens (`--duration-fast` / `--duration-instant`) than full-bleed edge sheet (`--duration-normal`)                                                         |
| Hold-to-confirm           | **Asymmetric hold:** fill is linear/honest while held; press-in responds immediately with no delay; cancel snaps with `--easing-exit` + short duration (faster than fill) |
| Rubber-band past edge     | Resistance, not hard stop — subtle and grows with overscroll; release snap-back is fast, no elastic bounce after button-close                                             |
| Bounce on release         | Only after drag applied force; button-close → no bounce / no elastic                                                                                                      |
| Snap-back under threshold | Fast — [speed.md](speed.md) exit bias                                                                                                                                     |

```css
.sheet[data-dragging] {
  transition-duration: 0s;
}

.sheet:not([data-dragging]) {
  transition:
    transform var(--duration-normal) var(--easing-entrance),
    opacity var(--duration-fast) var(--easing-entrance);
}

.sheet[data-ending-style] {
  transition-duration: var(--duration-instant);
  transition-timing-function: var(--easing-exit);
}
```

Write `transform` on the dragged element. Do not drive child motion from an inheritable CSS var on a parent (recalc tax on long lists).

## Reduced motion

Preflight kills decorative transitions/animations ([principles.md](principles.md)). **Tracking stays** — gesture tracking remains 1:1 because the user produces that motion. On release under `prefers-reduced-motion: reduce`, jump or short settle to the final position — no bounce, elastic, or fling spectacle.

## Mobile / PWA

- Test on a **real device** (LAN IP) — trackpad and fast desktop hide roughness.
- Hit targets ≥ **44×44** CSS px (invisible hitbox OK).
- Set `touch-action` so the browser does not steal the drag axis.
- Hover gate: `@media (hover: hover) and (pointer: fine)` ([principles.md](principles.md)).
- Prefer `transform` / `opacity` only — [performance.md](performance.md).

## Library rule

CSS / `@starting-style` / WAAPI first. The only allowed JS animation library is `motion`, and only if necessary. If CSS/WAAPI cannot express the gesture behavior: **STOP and ASK the user** before proceeding with `motion`; never install or propose it silently. Never make a non-Vira stack a requirement.

## Gotchas

- Non-Vira animation stack drag APIs as required stack → wrong; Vira sheets + specs first. Only `motion`, only after asking the user.
- Spring or transition during track → syrup lag.
- React state per `pointermove` → jank; write styles / motion values off the render path.
- Keyframes on interruptible gesture surfaces → jumps when retargeted.
- Elastic bounce after button-close or rubber-band past edge → wrong.
- Velocity dismiss based on distance alone → short flicks feel broken.

## Validation

- Track is 1:1; release uses tokens
- Velocity dismiss, rubber-band, and asymmetric hold covered
- Overlay linkage follows drag progress
- Mobile checklist considered for PWA / touch
- Reduced motion: track stays 1:1; decorative settle killed or instant
- No JS animation library added without asking
