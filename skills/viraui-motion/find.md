# Find

Read-only hunt for missing motion: “what could animate here?”, “make it feel more alive”, “find missing motion”. Do not implement; hand approved items to [build.md](build.md). Restraint first: a short high-conviction list beats a wishlist. Cap at **5–7** suggestions per app (fewer per view), ordered by leverage.

## Gate (every candidate)

Use the canonical frequency/purpose gate in [principles.md](principles.md) and token budget in [speed.md](speed.md):

1. **Frequency** — 100+/day or keyboard → reject. Tens/day → near-imperceptible only or reject. Occasional / rare → eligible.
2. **Purpose** — must name one purpose from [principles.md](principles.md): feedback, spatial consistency, state indication, prevent jarring change, explanation, or delight (rare only).
3. **Budget** — must fit [speed.md](speed.md) tokens (functional UI inside `--duration-instant` / `--duration-fast` / `--duration-normal`). If it “only works” as slow spectacle → reject.
4. **Function** — dense data / charts the user reads or acts on → reject decorative motion.

Fail any step → put it in **Rejected** with the reason.

## Where to hunt — Vira recipes

| Seam / surface                                    | Typical purpose                | Vira recipe                                                                                                                                                           |
| ------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overlay open/close (Dialog, Popover, Menu, Sheet) | Spatial + prevent jarring      | Use `@viraui/react` parts + Base UI `data-starting-style` / `data-ending-style` / `--transform-origin`; centered Dialogs stay centered; sheets/drawers use Vira parts |
| Expand/collapse disclosure                        | State indication               | Token transition + `@starting-style` where mount is CSS-only; Accordion size paths from **viraui-design** `styling.md`                                                |
| Toast / banner enter-exit                         | Spatial consistency            | Vira parts + evocative tokens only when attention is intentional; enter and exit on the same edge                                                                     |
| Press / toggle feedback                           | Feedback                       | Immediate `:active` / press state, `--duration-instant`, transform only; no click delay                                                                               |
| Tab / segmented indicator travel                  | State indication               | Token transition on the indicator; never keyframes on rapid navigation                                                                                                |
| Empty → first content                             | Prevent jarring / rare delight | Fade or `@starting-style` with tokens; stagger only via [choreography.md](choreography.md) budget                                                                     |
| Hold-to-confirm                                   | Feedback                       | Linear fill while held, cancel faster with `--easing-exit` + short token; tracking stays 1:1 ([gestures.md](gestures.md))                                             |
| Destructive confirm                               | Feedback (functional only)     | Functional tokens, no elastic/wiggle                                                                                                                                  |
| Sheet drag / swipe dismiss                        | Spatial + feedback             | Vira sheet parts + token settle; if CSS/WAAPI cannot express the gesture, **STOP and ASK** before `motion` ([gestures.md](gestures.md))                               |
| List / settings stagger                           | Orientation on rare surfaces   | [choreography.md](choreography.md) lead/support/static cast; token-derived stagger budget; never on high-frequency lists                                              |

Skip: command palette / shortcut chrome, every-section scroll reveal, hover scale on dense tables, infinite pulse on persistent chrome, decorative motion on tables/charts.

## Output format

```markdown
### Suggestions

1. [surface] — purpose: … — tokens: --duration-* / --easing-* — notes: …
   …

### Rejected

- [surface] — reason: frequency | purpose | budget | function
```

No code edits. If the user asks to implement one item → [build.md](build.md).

## Gotchas

- Non-Vira animation stacks as suggestion or default → wrong; Vira parts + tokens. Only `motion`, only if necessary, only after **STOP + ASK**.
- Raw duration/easing literals in proposals → map to `--duration-*` / `--easing-*`.
- Respect documented decisions; do not propose motion that contradicts an explicit spec/comment — flag the conflict instead.
- Say when a suggestion needs real-device validation (touch feel, refresh-rate feel) that code cannot judge.

## Validation

- ≤7 suggestions; every row passed the gate
- Rejected section present when candidates failed
- Read-only; no edits applied
