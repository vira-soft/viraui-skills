# Timing

Easing = speed over duration. **Never invent curves.** Durations: [speed.md](speed.md).

| Token               | Character         | When                                                            |
| ------------------- | ----------------- | --------------------------------------------------------------- |
| `--easing-standard` | Smooth default    | Default state change: hover, indicator, accordion, position     |
| `--easing-entrance` | Incoming ease     | Incoming: modal, popover, menu, toast-in, user-triggered reveal |
| `--easing-exit`     | Leaving ease      | Leaving: dismiss, collapse, close — pairs with shorter duration |
| `--easing-elastic`  | Playful overshoot | Press, toast. Not errors/data tables                            |
| `--easing-wiggle`   | Attention wiggle  | Attention wiggle. Rare. Never loop on content                   |

Do not paste curve stop lists into app CSS. Call the var. Theme CSS already has the curves.

## Checklist

1. Default state change → `--easing-standard`.
2. Incoming surface → `--easing-entrance`; leaving → `--easing-exit` + shorter duration.
3. Playful press/toast only → `--easing-elastic` / `--easing-wiggle`.
4. JS that must time → `tokens.easing.*` from `@viraui/foundation/<brand>/nested` (see [speed.md](speed.md)).

## Defaults

```css
.indicator {
  transition: inline-size var(--duration-fast) var(--easing-standard);
}

.popup {
  transition:
    opacity var(--duration-instant) var(--easing-entrance),
    transform var(--duration-instant) var(--easing-entrance);
}

.popup[data-ending-style] {
  transition-timing-function: var(--easing-exit);
  transition-duration: var(--duration-instant);
}

.pressable {
  transition: translate var(--easing-elastic) var(--duration-instant);
}
```

CSS is enough for UI enter/exit/hover. Do not add a JS animation library for standard feedback; the only allowed JS animation library is `motion`, only if necessary, and only after **STOP + ASK** the user ([build.md](build.md)).

## Gotchas

- **Tokens only** — no easing keywords, homemade curves, invented `--spring`, or parallel `--ease-*` tokens.
- Entrance curve on dismiss = wrong; use `--easing-exit`.
- Elastic on validation errors or dense tables = wrong ([animations.md](animations.md)).
- “CSS cannot do physics” → `--easing-elastic` already does; do not add a JS spring runtime for that. If CSS/WAAPI truly cannot express the behavior, STOP and ask before `motion`.
- **Do not skip custom CSS** — same easing table applies to consumer chrome.
- **`prefers-reduced-motion`** still required ([principles.md](principles.md)).

## Validation

- Every easing is `--easing-*` or `tokens.easing.*`
- Exit uses `--easing-exit` (not entrance)
- No elastic/wiggle on error/destructive/dense data
