# Performance

Question is “does each frame finish in time?” — not easing taste ([timing.md](timing.md)) or whether to animate ([principles.md](principles.md)). Diagnostics by default; edit code only when the user asks. Prefer CSS / WAAPI for predetermined motion; JS only when interruptible / gesture-driven. Engine ladders for scroll/stagger: **viraui-design** [styling.md](../viraui-design/styling.md).

## Diagnose in order

1. **Name the cause from evidence** before changing code — DevTools Performance/rendering/layers, paint flashing, React DevTools, real-device test. Never “added `will-change`, seems smoother”.
2. **Property tier** — default animate `transform` + `opacity`; other properties need a reason (see tiers below).
3. **`transition: all`** — remove it; list exact properties.
4. **Main thread vs CSS/WAAPI** — move predetermined motion to CSS or WAAPI (off main-thread when possible); JS/rAF loops and React state per frame stay on the main thread.
5. **Inherited CSS vars** — stop driving many children’s transforms via an inheritable custom property on a parent (recalc tax on long lists); write `transform` on the animated element.
6. **Blur / shadow** — keep animated `blur()` small, prefer fade; prefer `filter: drop-shadow()` over animating `box-shadow`; test Safari.
7. **`will-change` last** — after property choice and main-thread diagnosis. Promote only the animating element; remove when idle if the layer is long-lived and costly.
8. **Verify on mid-range phone / 120Hz**, not a fast laptop.

## Symptom → cause

| Problem                             | First fix                                                                                                                          |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Stutters while moving               | Prefer `translate` / `scale` / `opacity` over `width` / `height` / `top` / `margin`                                                |
| Choppy shadow                       | Prefer `filter: drop-shadow()` over animating `box-shadow`                                                                         |
| Jank only under load / navigation   | Move predetermined motion to CSS or WAAPI (off main-thread when possible)                                                          |
| React hand-rolled loop drops frames | Write `ref.current.style`, not React state per frame                                                                               |
| Drag slower as list grows           | Stop driving child transforms via inheritable CSS vars on parent; transform dragged element                                        |
| Blur lag (especially Safari)        | Keep animated `blur()` small; prefer fade                                                                                          |
| Extra properties animate            | Replace `transition: all`                                                                                                          |
| 1px jump when motion starts/ends    | `will-change: transform` **last**, only after you see the jump                                                                     |
| Jank with `motion` already in repo  | Check shorthand targets (`x`/`y`/`scale`) vs string `transform` for conflicts/compositing — diagnosis only, not an upgrade mandate |

## Property tiers

| Tier      | Examples                                                          | Cost               |
| --------- | ----------------------------------------------------------------- | ------------------ |
| Composite | `transform`, `opacity` (and some `filter` / `clip-path` — verify) | Cheapest           |
| Paint     | `box-shadow`, `border-radius`, `color`                            | Redraw each frame  |
| Layout    | `width`, `height`, `padding`, `margin`, `top`, `left`             | Relayout neighbors |

Swap down: grow with `scale()`, move with `translate()`, show/hide with `opacity`. Accordion height is a documented exception when no transform equivalent exists — still prefer modern size animation paths in **viraui-design** [styling.md](../viraui-design/styling.md).

## Frame budget

About 16.7ms at 60Hz and 8ms at 120Hz. Layout thrash on complex pages can eat dozens of frames — pick composite properties first.

## First answer rule

First answer = fix property + CSS/WAAPI, **not adding `motion`**. If `motion` is already in the repo, diagnose the actual animated property; do not prescribe an upgrade or library swap. The only allowed JS animation library is `motion`, only if necessary; if CSS/WAAPI truly cannot express the behavior, **STOP and ASK the user** before proposing it — never install silently. Never make a non-Vira stack a requirement.

## Report format

Report in chat unless the user asked for edits:

```markdown
| Where | Symptom | Cause | Fix | Verify |
| ----- | ------- | ----- | --- | ------ |
```

Tokens still apply — [speed.md](speed.md) / [timing.md](timing.md); raw ms/s is not a perf fix. If asked to edit, stay within the performance fix (properties/engine/off-main-thread); do not rewrite motion style or timing unless asked. Respect documented decisions; say what cannot be judged from code (real-device frame cost, touch latency).

## Gotchas

- Animation-library/version drama as first answer → wrong; CSS/WAAPI + tokens first.
- Inherited CSS custom props driving many children’s transforms → list lag.
- `will-change` sprayed on every card → memory / layer tax.
- `transition: all` hides which properties are expensive — always list them.

## Validation

- Cause named; property tier justified
- No `transition: all`
- Gesture track still writes transform on the element ([gestures.md](gestures.md))
- Reduced-motion path unchanged ([principles.md](principles.md))
- No JS animation library added without asking
