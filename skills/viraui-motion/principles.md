# Principles

Motion supports task. Same tokens for `@viraui/react` **and** custom consumer CSS. This file owns the canonical frequency/purpose gate, closed-state visibility, hover gate, and reduced-motion contract.

## Frequency and purpose (canonical)

| Frequency / context                                                                 | Motion decision                                                          |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 100+/day or keyboard-initiated (shortcuts, command palette, tab switch, dense rows) | No enter/exit motion; instant state                                      |
| Tens/day (hover, list nav)                                                          | Near-imperceptible (`--duration-instant` / `--duration-fast`) or nothing |
| Occasional (modals, sheets, popovers, toasts)                                       | Standard functional tokens                                               |
| Rare / first-time                                                                   | Delight budget — evocative allowed ([animations.md](animations.md))      |

**Purpose must be named:** feedback · spatial consistency · state indication · prevent jarring change · explanation · delight (rare tier only). Cannot name one → do not animate. Dense data the user reads or acts on → no decorative motion.

**Value:** helps orientation, feedback, or continuity? **Efficiency:** stalls task or hurts performance? Fail either → skip or simplify.

Then:

1. Functional hover/press/focus/expand/overlay → animate with tokens unless reduced-motion.
2. Pair motion with text, chip, focus, or `aria-*` — never meaning by motion alone (see **viraui-design** [accessibility.md](../viraui-design/accessibility.md)).
3. Every authored animation includes a reduced-motion path (or relies on preflight kill — see below).
4. Building end-to-end → [build.md](build.md). Subtracting excess → [remove.md](remove.md).

## Defaults

| Situation                         | Default                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| Hover, press, expand, overlay     | Functional tokens (`--duration-fast` / `--duration-instant`)                       |
| Toast / celebration               | Evocative — [animations.md](animations.md)                                         |
| Error, destructive, dense data    | Functional only — no elastic/wiggle                                                |
| Keyboard / 100+/day chrome        | Instant state — no enter/exit animation                                            |
| Custom sidebar / card / table CSS | Same contract as Vira components                                                   |
| Duration / easing                 | `--duration-*` / `--easing-*` only — [speed.md](speed.md) / [timing.md](timing.md) |

## Closed-state visibility

A closed surface that stays mounted must not remain hit-testable or focusable just because it is `opacity: 0`. Hide it with `visibility: hidden` (or equivalent) and remove hit-testing (`pointer-events: none`) and tab order (`inert` / hidden visibility); restore all three on open. Base UI closed surfaces follow the `@viraui/react` parts' `data-ending-style` behavior. Do not leave orphaned invisible controls reachable by mouse, touch, or keyboard.

## Hover gate

Hover-only feedback belongs inside `@media (hover: hover) and (pointer: fine)` so touch devices do not receive sticky hover. Press and focus states stay available to coarse pointers.

## Reduced motion

Preflight kills motion globally on `*` with `animation: none !important` and `transition: none !important`, beating later layers. Do not add broad overrides to soften motion. Component CSS needs extra `@media (prefers-reduced-motion: reduce)` rules only when the **final state** must change beyond killing timing — for example mounted overlays whose `data-starting-style` / `data-ending-style` states would leave the surface mid-position. Place these after the base state rules so the final state wins specificity without fighting preflight timing:

```css
/* Preflight already kills transition/animation — add only when final state must change */
@media (prefers-reduced-motion: reduce) {
  .overlay[data-starting-style],
  .overlay[data-ending-style] {
    opacity: 1;
    transform: none;
  }
}
```

JS motion (count-up, typewriter): `matchMedia('(prefers-reduced-motion: reduce)')` → jump to final state. Gesture tracking stays **1:1** under reduced motion ([gestures.md](gestures.md)).

Vestibular-safe: no exaggerated z-depth; prefer fade over slide when unsure; no autoplay without controls; no blink/flash; no multi-axis chaos.

## Gotchas

- **Tokens only** — no raw ms/s, easing keywords, or non-Vira animation stacks for standard UI feedback.
- **`prefers-reduced-motion` is non-negotiable** — preflight covers kill; still handle JS and final-state overrides. Do **not** keep “gentler” bounce under reduce.
- **Do not skip custom CSS** — “Vira already animates” does not exempt consumer chrome.
- Instant show/hide is still a motion choice; expand/collapse gets functional tokens unless reduced-motion or the frequency gate fails.
- Elastic/wiggle = brand personality on press/toast — not errors or data tables.
- Closed mounted surfaces need `visibility` + no hit/tab, not only `opacity: 0`.

## Validation

Stop if:

- Raw duration/easing literals or invented tokens
- Custom CSS left unanimated “for later” while Vira parts move
- Motion is only the “saved” / “new” signal
- Keyboard / 100+/day chrome still has enter/exit motion
- Hover effects lack the fine-pointer gate
- All motion refs loaded “to be safe”
