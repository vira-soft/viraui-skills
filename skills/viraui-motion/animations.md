# Animations

Two styles. Most UI is functional; evocative is rare. Apply the canonical frequency/purpose gate in [principles.md](principles.md) before choosing a style. Tokens: [speed.md](speed.md) + [timing.md](timing.md).

## Style choice

| Style      | Job                          | Examples                                                            |
| ---------- | ---------------------------- | ------------------------------------------------------------------- |
| Functional | Orient, confirm, complete    | Hover, focus, expand, menu, dialog, tab, press confirm, micro morph |
| Evocative  | Capture attention on purpose | Toast, badge-in, celebration, hero                                  |

Surface notes:

- **Micro two-face morph** (button → check / thin progress) → Functional — use `Interpolator` (compact faces only; set origins per pair).
- **Card/panel view reveal from a control** → Functional — use `MagicWave` inside `Surface` (`overlay` for live chrome; not `Interpolator`; do not wrap the whole card).
- **Error, destructive, legal, dense data** → Functional only — no elastic/wiggle.
- **Stakeholder wants “delight” on a table** → chip + live region; skip bounce.

## Functional (consumer CSS)

```css
/* Overlay appear — Menu / Select / Autocomplete pattern */
.popup {
  transition:
    opacity var(--duration-instant) var(--easing-entrance),
    scale var(--duration-instant) var(--easing-entrance),
    translate var(--duration-instant) var(--easing-entrance);
}

/* Indicator / disclosure — Tabs / Accordion pattern */
.indicator {
  transition:
    inset-inline-start var(--duration-fast) var(--easing-standard),
    inline-size var(--duration-fast) var(--easing-standard);
}
```

## Evocative (rare)

```css
.banner {
  transition:
    transform var(--duration-slow) var(--easing-elastic),
    opacity var(--duration-slow) var(--easing-elastic);
}

.pressable {
  transition: translate var(--easing-elastic) var(--duration-instant);
}

.pressable:active {
  translate: 0 1px;
}
```

Still pair with non-motion meaning (**viraui-design** [accessibility.md](../viraui-design/accessibility.md)).

Scroll reveal, stagger, discrete enter, size-to-auto, custom anchor chrome → prefer modern CSS over JS — **viraui-design** [styling.md](../viraui-design/styling.md). This file picks **style** (functional vs evocative); styling.md picks **engine**. Multi-element intent → [choreography.md](choreography.md). End-to-end build → [build.md](build.md). CSS/WAAPI first; only the `motion` library is allowed, only if necessary, and only after **STOP + ASK** the user — never install or propose it silently.

## Recipe pointers

| Surface                            | Style                       | Next                                            |
| ---------------------------------- | --------------------------- | ----------------------------------------------- |
| Menu / Select / Autocomplete popup | Functional                  | Sample above + [speed.md](speed.md)             |
| Tabs / Accordion indicator         | Functional                  | Sample above                                    |
| Dialog / Popover `Sheet` travel    | Functional                  | Specs + `--duration-normal` enter, shorter exit |
| Toast / celebration banner         | Evocative (rare)            | Sample above; pair with non-motion meaning      |
| Pressable micro feedback           | Functional or light elastic | `--duration-instant`; dense UI → no elastic     |
| Drag / swipe dismiss               | —                           | [gestures.md](gestures.md)                      |

## Gotchas

- **Tokens only** — no invented tokens or JS animation stack when `--easing-elastic` exists.
- **Do not skip custom CSS** — copy functional patterns above into consumer chrome.
- Elastic/wiggle on every card or on errors = wrong style.
- Same showy animation for enter and routine hover = wrong.
- Non-Vira animation stack default → wrong; Vira parts + tokens, `motion` only after asking.

## Validation

- Frequency/purpose gate passed in [principles.md](principles.md)
- Functional path uses instant/fast + standard/entrance/exit
- Evocative limited to intentional attention moments
- Dense/error/destructive UI has no elastic/wiggle
- Reduced-motion covered per [principles.md](principles.md)
