# Build

Ordered construction for one interaction's motion. Gate first — zero lines of motion can succeed if step 1 fails. Tokens: [speed.md](speed.md) / [timing.md](timing.md). Style pick: [animations.md](animations.md). Multi-element: [choreography.md](choreography.md). Gestures: [gestures.md](gestures.md). Interrupts: [interrupt.md](interrupt.md).

## Sequence

### 1. Should it animate?

Apply the canonical frequency/purpose gate in [principles.md](principles.md):

- Keyboard / 100+/day (shortcuts, command palette, dense rows) → **no motion**; stop and offer instant state / static affordance.
- Tens/day → near-imperceptible (`--duration-instant` / `--duration-fast`) or nothing.
- Occasional (modals, sheets, popovers, toasts) → standard functional tokens.
- Rare / first-time → delight budget; evocative allowed per [animations.md](animations.md).

### 2. Purpose and value

Name one purpose from [principles.md](principles.md) (feedback, spatial consistency, state indication, prevent jarring change, explanation, rare delight). Cannot name it → do not build. Dense data the user reads/acts on → no decorative motion. Pair motion with text, chip, focus, or `aria-*` so meaning never rests on motion alone.

### 3. Tool ladder (cheapest first)

| Need                                                | Tool                                                              |
| --------------------------------------------------- | ----------------------------------------------------------------- |
| Hover / press / class or data-attr toggle           | CSS `transition` + tokens                                         |
| Enter on mount without JS state                     | `@starting-style`                                                 |
| Predetermined motion under load                     | CSS `animation`                                                   |
| Programmatic, no library                            | WAAPI + foundation nested durations                               |
| Scroll / stagger / size morph                       | **viraui-design** [styling.md](../viraui-design/styling.md) first |
| Overlay / sheet / toast / menu                      | Compose `@viraui/react` parts — do not hand-roll focus traps      |
| Only after CSS/WAAPI cannot express + user approval | `motion` (never installed or proposed silently)                   |

Do not install a JS animation library for fade or standard feedback. The only allowed JS animation library is `motion`, and only if necessary. If CSS/WAAPI cannot express the behavior: **STOP and ASK the user** before proceeding with `motion`; never install or propose it silently. Never make a non-Vira animation stack a requirement.

### 4. Properties — origin, scale, press

- Prefer `transform` + `opacity` ([performance.md](performance.md)).
- Never start from `scale(0)` — use ~`0.9–0.97` + opacity `0`.
- **Origin:** trigger-anchored popovers/menus originate at the trigger via Base UI `--transform-origin` / part docs; centered Dialogs stay centered; sheets/drawers use Vira parts.
- **Press:** respond immediately on pointer down (`:active` / press state), `--duration-instant`, transform only; never wait for click/release or use elastic on dense UI.
- Prefer `%` in `translate()` over magic px.
- Set `transform` on the animated element — not via an inheritable parent CSS variable.

### 5. Duration + easing

Map to [speed.md](speed.md) / [timing.md](timing.md). Exit shorter than enter. Tokens only — no raw ms/s, homemade curves, or parallel `--ease-*` tokens; JS timing from `@viraui/foundation/<brand>/nested`.

### 6. Interrupt, exit, closed state

Rapid / reversible UI → transitions (retargetable), not keyframes. Gesture surfaces → [gestures.md](gestures.md). Interrupted input → [interrupt.md](interrupt.md). Closed mounted surfaces keep `visibility` + no hit/tab ([principles.md](principles.md)). Overlay enter/exit use Vira parts with Base UI `data-starting-style` / `data-ending-style`. Ship reduced motion and the hover gate together per [principles.md](principles.md).

### 7. Verify

- Frequency + purpose recorded
- Tokens only; reduced-motion present; hover gate present
- Cheapest tool that works; Vira parts before custom overlay chrome
- Origin, `scale(0)`, and immediate press rules respected
- Mid-flight interrupt does not jump, restart, or ignore clicks

## Recipe pointers (Vira)

| Surface                     | Start from                                                                   |
| --------------------------- | ---------------------------------------------------------------------------- |
| Overlay appear              | [animations.md](animations.md) functional popup sample + Base UI state attrs |
| Disclosure / tabs indicator | Same file — indicator sample                                                 |
| Dialog / Popover sheet      | Specs + composition; travel `--duration-normal`, exit shorter                |
| Toast / banner              | Vira parts; evocative tokens only when attention is intentional              |
| Accordion height            | Design `styling.md` size paths; tokens on transition                         |
| Press / toggle              | Immediate press state + `--duration-instant`; transform only                 |
| Drag / swipe sheet          | [gestures.md](gestures.md) + Vira sheet parts                                |

## Gotchas

- Approximating curves “because familiar” → defect; use theme tokens.
- Parallel token systems (`--ease-*` forks) → defect.
- Reduced-motion / hover gate as follow-up → ship together.
- `scale(0)`, delayed press, or origin at center on trigger popovers → defect.
- Non-Vira animation stack default → defect; `motion` only after **STOP + ASK**.

## Validation

- Frequency + purpose recorded
- Tokens only; reduced-motion and hover gate present
- Press immediate; origin and `scale(0)` rules checked
- Cheapest tool that works; Vira parts before custom overlay chrome
- No JS animation library added without asking
