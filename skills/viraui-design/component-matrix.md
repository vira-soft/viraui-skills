# Component selection matrix

**When to read:** quick intent → public component id. **Not** API authority.

Confirm candidate in `@viraui/react/specs/index.yaml`, then open that surface’s DSDS document (`components/<id>/<id>.dsds.yaml`) + generated `api.yaml` for props/hooks. Discovery order → [discovery.md](discovery.md).

Ids below are package folder/index ids (co-located exports share parent folder — e.g. `ButtonLink` → `button`).

## Action vs display vs progress

| Need                           | Component                                                | Specs id             |
| ------------------------------ | -------------------------------------------------------- | -------------------- |
| Labeled click action           | `Button`                                                 | `button`             |
| Navigate looking like `Button` | `ButtonLink`                                             | `button`             |
| Icon-only action               | `IconButton`                                             | `icon-button`        |
| Icon-only navigation           | `IconButtonLink`                                         | `icon-button`        |
| Default action + related Menu or Popover | `SplitButton` (`Action` + `Menu` or `Popover` + `Trigger`) | `split-button` |
| Two-state icon toggle          | `ToggleButton`                                           | `toggle-button`      |
| Two-state labeled toggle       | `ToggleTextButton`                                       | `toggle-text-button` |
| Mutually exclusive toggles     | `ToggleGroup` + `ToggleButton` and/or `ToggleTextButton` | `toggle-group`       |

| Small label/tag | `Chip` | `chip` |
| Corner status overlay (dot or count pill) | `Badge` | `badge` |
| In-progress/indeterminate | `LinearProgress` | `linear-progress` |
| Determinate metric (storage, score) | `Meter` | `meter` |
| Discrete icon-row score/level | `IconMeter` | `icon-meter` |
| Composable round dial/polar gauge | `Gauge` (+ parts); interactive via `GaugeControl` (linear bars → `Slider`) | `gauge` |
| Inline rolling locale number | `Odometer` (nest in `Text`/`Title`; `fractionDigits` default `'auto'`; `duration` token steps; `roll` continuous/digit; `prefix`/`suffix`/`label`; `animateOnView`; optional spring `transition`) | `odometer` |
| Loading placeholder | `Skeleton` (block or `Skeleton.Overlay`) | `skeleton` |
| Inline loading indicator | `Spinner` (29 catalog variants + legacy `bars`/`dot-grid`/`dots`; props → `@viraui/react/specs`) | `spinner` |
| Micro two-face size-match morph | `Interpolator` (Button → check/thin progress; compact faces; origins case-by-case; not icon `interpolateIcons`) | `interpolator` |
| Card/panel distortion-wave reveal | `MagicWave` inside `Surface` (`children` / `revealedContent` / `overlay`; handle `play`/`reverse`/`reset`/`prepare`; system reduced-motion; engine internal; skip via `data-magic-wave-skip`) | `magic-wave` |

## Overlays and notifications

| Need                                         | Component     | Specs id       |
| -------------------------------------------- | ------------- | -------------- |
| Bottom sheet/focused task                    | `Dialog`      | `dialog`       |
| Anchored contextual panel                    | `Popover`     | `popover`      |
| Action/account menu                          | `Menu`        | `menu`         |
| Pointer / long-press / host context commands | `ContextMenu` | `context-menu` |
| Hover/focus hint                             | `Tooltip`     | `tooltip`      |
| Transient notification                       | `Toast`       | `toast`        |

**Dialog vs Popover:** Dialog interrupts with sheet + scrim; Popover anchors for lightweight context. **Menu** is button-anchored (and handle-detached) command lists. **Context Menu** is pointer / long-press / host context commands. Neither wraps in Popover — each owns portal + list keyboard. Do not mix `Menu.*` parts into a Context Menu tree.

## Layout and structure

| Need                                | Component                                | Specs id                                                                                                     |
| ----------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Flex row/column                     | `Stack`                                  | `stack`                                                                                                      |
| CSS grid tracks                     | `Grid`                                   | `grid`                                                                                                       |
| Themed panel/card                   | `Surface`                                | `surface`                                                                                                    |
| Lock child box to CSS aspect-ratio  | `AspectRatio`                            | `aspect-ratio`                                                                                               |
| Contained scrollport + chrome/fade  | `ScrollArea`                             | `scroll-area`                                                                                                |
| Break out of padding                | `Bleed`                                  | `bleed`                                                                                                      |
| Visually hidden, AT-accessible text | `SROnly`                                 | `sr-only`                                                                                                    |
| Column masonry grid                 | `Masonry`                                | `masonry`                                                                                                    |
| Divider                             | `Separator`                              | `separator`                                                                                                  |
| Shadow/elevation helper             | `Elevator`                               | `elevator`                                                                                                   |
| Viewport match helper               | `BreakpointsProvider` + `useBreakpoints` | `breakpoints` — [responsive.md](responsive.md)                                                               |
| RTL/reading direction               | `DirectionProvider` + `useDirection`     | `direction-provider` — [responsive.md](responsive.md) (provider + `dir` on `html`; ≠ Stack flex `direction`) |

## Typography

| Need                          | Component    | Specs id     |
| ----------------------------- | ------------ | ------------ |
| Body text                     | `Text`       | `text`       |
| Heading/display               | `Title`      | `title`      |
| Multi-line clamp              | `ClampText`  | `clamp-text` |
| Fit copy to inline width      | `FitText`    | `fit-text`   |
| Long-form document rhythm     | `Prose`      | `prose`      |
| Decorative shimmer text       | `Shimmer`    | `shimmer`    |
| Decorative typewriter         | `Typewriter` | `typewriter` |
| Decorative arrow/note callout | `Annotate`   | `annotate`   |

## Forms

| Need                            | Component              | Specs id       |
| ------------------------------- | ---------------------- | -------------- |
| Single-line input               | `Textfield`            | `textfield`    |
| One-time/verification code      | `OTPField`             | `otp-field`    |
| Numeric stepper/scrub           | `NumberField`          | `number-field` |
| Multi-line input                | `Textarea`             | `textarea`     |
| Dropdown select                 | `Select`               | `select`       |
| Filterable select (fixed items) | `Combobox`             | `combobox`     |
| Free-form suggest/filter        | `Autocomplete`         | `autocomplete` |
| Boolean option                  | `Checkbox`             | `checkbox`     |
| Multi-select group              | `CheckboxGroup`        | `checkbox`     |
| Single-select group             | `RadioGroup` + `Radio` | `radio`        |
| Group legend/copy               | `Fieldset`             | `fieldset`     |
| Toggle on/off                   | `Switch`               | `switch`       |
| Numeric range                   | `Slider`               | `slider`       |

`Field` is from `@base-ui/react`, not Vira. Textfield/Textarea/Select/Combobox/Autocomplete/OTPField/NumberField own their Field root.

## Navigation patterns

| Need                            | Component    | Specs id     |
| ------------------------------- | ------------ | ------------ |
| Tabbed sections                 | `Tabs`       | `tabs`       |
| Single-section expand/collapse  | `Disclosure` | `disclosure` |
| Multi-item expand/collapse list | `Accordion`  | `accordion`  |

## Media and identity

| Need                | Component     | Specs id       |
| ------------------- | ------------- | -------------- |
| User avatar         | `Avatar`      | `avatar`       |
| Overlapping avatars | `AvatarGroup` | `avatar-group` |

Icons/glyphs/icon slots (any library) → [icons.md](icons.md).

## Effects (decorative)

Use sparingly — `Glow`, `Beam`, `StaticNoise`, `ProgressiveBlur`, `MagicWave` are GPU/memory/CPU-heavy and hurt performance when stacked or repeated. Prefer **one focal effect per view**; confirm do/dont in that component’s DSDS document.

| Need                            | Component         | Specs id           |
| ------------------------------- | ----------------- | ------------------ |
| Noise overlay                   | `StaticNoise`     | `static-noise`     |
| Progressive blur overlay        | `ProgressiveBlur` | `progressive-blur` |
| Pointer-driven border highlight | `Glow`            | `glow`             |
| Animated border/line/pulse      | `Beam`            | `beam`             |
| Distortion-wave view reveal     | `MagicWave`       | `magic-wave`       |

## Surface sync (monorepo authors)

When public `@viraui/react` component is added/changed/removed, update this intent table and `viraui-a11y/vira-map.md` in **same change**. Do not reintroduce encyclopedia pages.

## Charts / data viz

Not `@viraui/react` folder. Intent “line/bar/area/pie/radar chart/graph/plot/data viz/visualize metrics” (even without naming package) → skill [charts.md](charts.md). Missing `@viraui/charts` → install + `@visx/visx` first. Authority = installed `@viraui/charts/specs` (`index.yaml` → `activity-routing.yaml` → `patterns/compose-*.dsds.yaml` / domain DSDS + `api.yaml`). Compose primitives; no packaged `LineChart`/`AreaChart`/`BarChart`. Collisions: charts `Text`/`Stack`/`Grid` ≠ react layout/type.

## Gotchas

| Mistake                                        | Use instead                              |
| ---------------------------------------------- | ---------------------------------------- |
| Treating this matrix as props authority        | DSDS document + `api.yaml` + types verify |
| `Button` with icon only                        | `IconButton` + `aria-label`              |
| `Surface elevation={…}`                        | `Elevator` around `Surface`              |
| Raw html + `display:flex`/`grid`/CSS `columns` | `Stack`/`Grid`/`Masonry`                 |
| Invented props from stories                    | DSDS document + `api.yaml` + source      |
| Packaged `LineChart` from `@viraui/charts`     | Compose `LinePath` + scales in app code  |

## Machine catalog

`@viraui/react/catalog.json` is small tooling index. Narrative discovery uses `@viraui/react/specs/index.yaml` → DSDS document + `api.yaml`.
