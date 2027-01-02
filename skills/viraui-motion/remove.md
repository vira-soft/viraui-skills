# Remove

Only subtraction. Never add or retune curves here — kept motion with ugly curves goes to [audit.md](audit.md), not retouched in this pass. Counterpart to [find.md](find.md). Burden of proof is reversed: motion stays only if it passes the gate.

## Gate

Canonical frequency/purpose gate lives in [principles.md](principles.md). Apply it as:

```
Keyboard-triggered (shortcut, command palette, focus jump)?
└── Yes → DELETE

Seen 100+/day (core nav, tab switch, dense list rows)?
└── Yes → DELETE

On functional data the user reads/acts on (tables, charts) without a real value change?
└── Yes → DELETE

Purpose named (feedback / spatial / state / anti-jank / explanation)?
├── No → rare first-time delight? KEEP : DELETE
└── Yes → tens/day?
          ├── Yes → REDUCE to near-imperceptible tokens
          └── No → over budget vs [speed.md](speed.md)? REDUCE : KEEP
```

Marketing gets more latitude for one hero explanation; repeated section scroll reveals still fail.

## Reducing (same motion, smaller)

| Today                               | Reduce toward                                                |
| ----------------------------------- | ------------------------------------------------------------ |
| Hover scale / lift / shadow         | Color/opacity only, `--duration-instant` / `--duration-fast` |
| Slide/scale on frequent surface     | Opacity only + fast tokens                                   |
| UI longer than `--duration-normal`  | Drop to fast/normal family                                   |
| Long stagger                        | Cap or delete — [choreography.md](choreography.md)           |
| Infinite pulse on persistent chrome | Once, or static end state                                    |

If reduced motion no longer carries purpose → delete.

## Hunt list (complete)

- Functional data (tables, charts the user reads/acts on) with decorative motion
- Spinners / skeleton shimmer outside token budget or looping on persistent chrome
- `transition: all` (animating extra properties)
- Shortcut-opened overlays with enter/exit
- Tab / segment / sidebar route crossfades inside app shell
- Hover transforms on dense rows
- Every-section scroll reveal (scroll observers, class toggles, AOS utilities)
- Persistent infinite loops (non-loading) and loading loops beyond budget
- Staggered lists opened many times/day
- Evocative elastic on tables/errors
- Keyframed motion on rapid/reversible or gesture surfaces

## Removal hazards

Check before deleting:

- Element left at hidden start state (`opacity: 0` / off-screen transform) with no final-state rule
- Code or tests waiting on `animationend` / timeout for unmount or state change — switch to instant unmount + clean state
- Unmount exit animation relied on by parent/state — remove dependency with the animation
- Layout animation was masking an underlying jump — removing reveals the shift; fix the layout, do not restore spectacle
- Focus moved after motion — focus target must exist and be focusable immediately
- Tests/selectors expect animation classes or timing — update stale expectations as part of cleanup
- Orphaned keyframes, unused CSS vars, dead JS animation imports/utilities — clean up
- Shared utility used by justified motion — narrow the change

Ask before removing a lockfile animation dependency.

## Vira cleanup

Prefer editing consumer CSS modules / local styles. Do not strip theme `--duration-*` / `--easing-*` definitions. Overlay behavior: confirm `@viraui/react` parts still meet specs after removing custom chrome (Base UI `data-starting-style` / `data-ending-style` / `--transform-origin` remain intact).

## Kept

Report what survives with its gate branch:

```markdown
### Kept

- [surface] — kept: purpose … / frequency … / token budget …
```

If a kept item has ugly curves or wrong tokens, hand it to [audit.md](audit.md) — do not retune it here.

## Gotchas

- Deleting bridging toast/sheet motion that prevents teleport → disorienting; KEEP if purpose holds.
- “Gentler” under reduced-motion as replacement for delete → wrong; reduced-motion kill is [principles.md](principles.md).
- Adding a token or changing easing while removing → out of scope; subtraction only.

## Validation

- Only subtractive edits
- Gate branch recorded per removal
- Hazards checked; theme tokens intact
- Kept section present
