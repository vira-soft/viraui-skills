# Component discovery

**When to read:** before choose component, invent prop/part, or read story for API truth.

## Stance

Compose **with** `@viraui/react` parts + props. Specs documents = map of those parts — open before JSX/CSS. Do **not** restyle Vira roots from memory of other libs or from mock **unless consumer expressly requests** override / personalization. Default custom CSS = app chrome system does not own. Package `PROTOCOL.md` § Compose with the system.

## Authority order

1. `@viraui/react/specs/index.yaml` — pick surface; **index-first, always**.
2. `@viraui/react/specs/activity-routing.yaml` — activity load plan (`choose-component`, `implement`, `compose-layout`, `foundation-attrs`, `foundation-motion`, `bootstrap`).
3. Scoped DSDS documents under `@viraui/react/specs/components/<id>/<id>.dsds.yaml` — when/how, usage guidelines/do-dont, patterns, accessibility.
4. Foundation DSDS documents under `@viraui/react/specs/foundation/` for attributes, toggles, elevation, bootstrap, theme-topics, motion, modules.
5. Generated `@viraui/react/specs/components/<id>/api.yaml` — public props, defaults, and `--vui-*` CSS hooks.
6. **Base UI API** (when the surface DSDS document links an upstream Base UI API via `refs`) — after Vira DSDS document + `api.yaml`, open that link for pass-through / native props. Never invent from memory.
7. Installed **types / source** — verify accepted props, inherited pass-through, defaults **after** docs (+ Base UI when linked). Never first discovery.
8. Stories — examples only. Never derive API/defaults from them.

Skills = routers only. Do **not** treat deleted encyclopedias or legacy surface JSON as API authority.

On disk: `node_modules/@viraui/react/dist/specs/…`. Package export: `@viraui/react/specs/*`.

**FORBIDDEN:** `ls` / `rg` / `grep` on `dist/components/**` or `*.d.ts` trees before `index.yaml` + target DSDS docs + `api.yaml`. Failure to route = index/content defect — not permission to tree-walk.

## Activity playbooks

| Activity                                                   | Load sequence (stop when sufficient)                                                                                                     |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Choose a component                                         | `index.yaml` → `activity-routing.yaml` (`choose-component`) → matrix pointer optional → **not** every `api.yaml`                       |
| Implement component Y                                      | index → routing (`implement`) → `components/<id>/<id>.dsds.yaml` + `api.yaml` → if DSDS `refs` links Base UI, open that API → a11y/patterns as needed |
| Compound overlay / form tree                               | [composition.md](composition.md) → DSDS document (`patterns` / guidelines) + `api.yaml`                                                  |
| Foundation attrs / vibrancy                                | index → routing (`foundation-attrs`) → `foundation/attributes.dsds.yaml` (+ toggles / elevation as needed)                               |
| Layout spacing / density                                   | [layout.md](layout.md) → routing (`compose-layout`) → `patterns/compose-layout-first.dsds.yaml` (+ related patterns) → confirm stack/surface/grid/masonry `api.yaml` + DSDS |
| Mobile-first / `@media` / `@container` / breakpoints / RTL | [responsive.md](responsive.md) → specs `breakpoints` + `direction-provider` DSDS docs + `api.yaml`                                       |
| Charts / graph / plot / data viz                           | [charts.md](charts.md) → install if missing → `@viraui/charts/specs/index.yaml` → `activity-routing.yaml` (`compose-chart`) — not `@viraui/react` folders |

## Layout discipline

Full rules + examples → [layout.md](layout.md). Summary: density default **medium**; container spacing floor = **`m`** (`s` = tight cluster, `xs`/`2xs` = optical micro pair only — never container gap/padding); every used layout root gets spacing props; flex→`Stack`, tracks→`Grid`, ragged→`Masonry`; confirm prop names in DSDS doc + `api.yaml`.

## Imports

```tsx
import { Button, Dialog, IconButton, Stack } from '@viraui/react';
import { X } from 'lucide-react';
// Icons (any lib) — playbook: icons.md
// Optional Vira: import { Xmark } from '@viraui/icons/react';
```

Root barrels for Vira components. Icon slots take any `ReactNode`. Icon a11y + import discipline → [icons.md](icons.md). `Field` = Base UI, not Vira export:

```tsx
import { Field } from '@base-ui/react';
```

## CSS identities

Catalog / index ids usually match component folder ids. Co-located exports (`ButtonLink`, `IconButtonLink`) live under parent folder DSDS document (`button`, `icon-button`).

CSS hooks in `api.yaml` = public `--vui-*` names. Full hook pattern: `--vui-{shared_contract}-{suffix}` — contract folder from the DSDS document `$extensions.com.viraui.sharedContract`. Confirm before inventing prefix. Ignore `--__*` — not consumer hooks.

## Public API discipline

**Default:** assemble with DSDS guidance + `api.yaml` + source/type props + public parts only. Omit equals-default props. Treat every Vira surface as known design-system part — not blank DOM node.

**Before custom CSS on Vira root:** open surface `api.yaml` **and** DSDS document. If React prop or parent Stack pattern covers need → use it. Stop. CSS / `--vui-*` only after docs prove gap. Full ladder → [styling.md](styling.md).

**Forbidden shortcut:** “I already know Button/Stack — ship CSS module, read docs later.” That = working **around** system. Unsolicited reshape CSS on Vira roots forbidden; consumer-requested overrides still need docs first (later: dedicated override layer).

### Base UI pass-through (required when linked)

Many Vira surfaces wrap `@base-ui/react`. After Vira DSDS document + `api.yaml`:

1. Read the DSDS document `refs`. If an upstream Base UI API link exists → open that Base UI API reference **before** inventing pass-through props.
2. Vira usually **extends** Base UI props, but may also:
   - wrap / rename underlying surface (e.g. Dialog → Base UI Drawer);
   - regroup several Base UI parts into one Vira part (e.g. Sheet / Popup owning Portal + Positioner + Popup).
3. Do **not** assume 1:1 part or prop names with Base UI. DSDS summary + upstream API link own mapping.
4. Still unsure after Vira doc + `api.yaml` + Base UI API → **ask user**. Don't guess.

No upstream API link in DSDS `refs` → Vira-only surface; skip Base UI.

| Control                                                | Slot                                      | Never                   |
| ------------------------------------------------------ | ----------------------------------------- | ----------------------- |
| `IconButton` / `IconButtonLink`                        | `icon`                                    | `children`              |
| `ToggleButton`                                         | `restingIcon` (+ optional `pressedIcon`)  | `children`              |
| Visible text action                                    | `Button` / `ButtonLink`                   | hacking icon-only APIs  |
| Visible value on `Slider` / `Meter` / `LinearProgress` | `renderValue` (`true` or Value formatter) | `showValue`             |
| Color-coded `Meter` / `Chip` fill                      | `variant` (`primary` or highlight token)  | raw `--highlight-*` CSS |

## Validation loop

1. Pick candidate from `index.yaml` (matrix = thin intent shortcut only) → follow `activity-routing.yaml`.
2. Open DSDS document + `api.yaml` for installed package version.
3. If DSDS `refs` links a Base UI upstream API → open that API for pass-through / native props.
4. Verify against types/source if needed.
5. Diff planned props/parts vs `api.yaml` + DSDS `$extensions.com.viraui`, Base UI (when linked), + source defaults.
6. Apply DSDS guidelines **do/dont** before writing CSS — treat donts as hard stops.
7. Still unsure → ask. Missing from those sources → stop; don't invent.

## Gotchas

- First discovery via `dist/components` or `*.d.ts` shell-parse.
- CSS module / utilities on Vira roots before opening surface DSDS document + `api.yaml` (compose-around, not compose-with).
- Inventing props from another library, Figma names, or stories.
- Assuming Base UI prop/part names without opening DSDS `refs` upstream API link (or inventing when Vira wrapped/regrouped).
- Guessing pass-through instead of asking after Vira doc + `api.yaml` + Base UI API.
- Writing CSS for job public prop already owns (skipping `api.yaml`).
- Inventing `width` / `height` / `inline-size` / `block-size: 100%` / size-fill `className` on Stack or **any** Vira control (works or not — e.g. square IconButton) instead of Stack fill props (`fullWidth` / `fullHeight` / `expandChildren` + stretch; Stack DSDS document) / control `fullWidth`.
- Inventing `paddingBlock*` / `paddingInline*` / side padding `style` on Stack/Surface/Grid when `vPadding`/`hPadding` `[start, end]` tuples cover one-sided inset.
- Wrapping `Separator` in a Stack only for `vPadding`/`hPadding`/`fullWidth` — Separator owns those props (`separator` DSDS document + `api.yaml`).
- Passing documented defaults “for clarity.”
- Setting `color` / accent props to part's own default (Gauge parts, `Meter`/`Chip` variant, `IconMeter` accent, `Text` tone) — omit; paint only where meaning must show — [styling.md](styling.md).
- `children` on icon-only controls.
- Inferring `--vui-*` prefix without `sharedContract`.
- Loading every `api.yaml` instead of index-first selective docs.

## Machine paths

- `@viraui/react/specs/PROTOCOL.md`
- `@viraui/react/specs/index.yaml`
- `@viraui/react/specs/activity-routing.yaml`
- `@viraui/react/specs/components/<id>/<id>.dsds.yaml`
- `@viraui/react/specs/components/<id>/api.yaml`
- `@viraui/react/specs/foundation/*.dsds.yaml`
- `@viraui/react/catalog.json` (tooling index only)

Intent → [component-matrix.md](component-matrix.md). Confirm in index + DSDS doc + `api.yaml`.
