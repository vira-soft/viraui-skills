# Charts (`@viraui/charts`)

Compose data viz in **app code** from token-styled visx primitives. Package ships **no** `LineChart`/`BarChart`/`PieChart`/`DonutChart`/`RadarChart`/`ResponsiveChart`.

**Authority:** installed `@viraui/charts/specs/*` (`index.yaml` → `activity-routing.yaml` → DSDS docs + `api.yaml`, index-first) — same publish model as `@viraui/react/specs`. This file is router + install gate — not second API encyclopedia.

## When to load (mandatory)

Load this ref when **any** of these fit — even if user never names `@viraui/charts`, visx, or this skill:

- Chart/graph/plot/series/sparklines
- Data visualization/“visualize metrics”/“represent data as …”
- Dashboard/analytics/KPI widgets that need chart
- Pie/donut/radar/spider/bar/line/area/stacked/cartesian viz
- Temptation to ship packaged `*Chart` wrapper or invent `--vui-charts-*`

Hub already listed? Still open this file before inventing SVG structure.

## Missing package gate (before specs)

1. Check consumer `package.json`/`node_modules` for `@viraui/charts`.
2. **Missing** → install defaults unless consumer named another chart stack:

```bash
pnpm add @viraui/charts @visx/visx
```

(`react`/`react-dom` already required by ViraUI.) Single visx peer = **`@visx/visx`** (single package). Do **not** install every `@visx/<pkg>` as separate peers.

3. Theme + `@viraui/react/preflight.css` must already exist (**viraui-setup**). Charts does **not** ship theme CSS or `--vui-charts-*`.
4. **Then** open installed specs (next section). Do not compose from memory or monorepo source.

First-time app bootstrap asking “will you use charts?” → **viraui-setup** [bootstrap.md](../viraui-setup/bootstrap.md) (same default install on yes).

## Specs first (mandatory)

Resolve from **installed** package — co-versioned with code in use. Prefer package exports; on disk under typical install:

| Export/path | Role |
| ------------------------------------------------------------------- | ------------------------------------------ |
| `@viraui/charts/specs/PROTOCOL.md` | Authority order |
| `@viraui/charts/specs/index.yaml` | Navigation index |
| `@viraui/charts/specs/activity-routing.yaml` | Activity → load lists |
| `@viraui/charts/specs/foundation/*.dsds.yaml` | Package topics |
| `@viraui/charts/specs/patterns/compose-*.dsds.yaml` | Compose recipes |
| `@viraui/charts/specs/components/<domain>/<domain>.dsds.yaml` | Domain guidance |
| `@viraui/charts/specs/components/<domain>/api.yaml` | Generated props/defaults/hooks |

On disk: `node_modules/@viraui/charts/dist/specs/…`.

1. Open `index.yaml` before any domain document.
2. Follow `activity-routing.yaml` (`bootstrap`, `compose-chart`, `implement-domain`, `responsive-size`).
3. Load only named documents + `api.yaml` (`foundation/*.dsds.yaml`, `components/<domain>/<domain>.dsds.yaml`, `components/<domain>/api.yaml`, `patterns/compose-*.dsds.yaml`).
4. Verify types/upstream visx docs **after** documents. Stories = examples only.

Package `PROTOCOL.md` wins on discovery order. Skills must not restate prop tables that live in DSDS documents or `api.yaml`.

**FORBIDDEN:** `ls`/`rg`/`grep` charts `dist/**` or `*.d.ts` before index + target DSDS docs + `api.yaml`; using `vira-ui` clone or this skill as API authority when `node_modules/@viraui/charts` is present.

## Import

```ts
import { LinePath, AxisBottom, GridRows, scaleLinear } from '@viraui/charts';
```

| Kind | Examples | Behavior |
| -------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------- |
| Styled | `LinePath`, `Bar`, `Axis*`, `Grid*`, `Tooltip`, `Legend*`, … | Token prop defaults; consumer props win |
| Passthrough | `scaleLinear`, `Group`, `useParentSize`, `ParentSize`, tooltip hooks, … | Re-export only — no Vira paint |
| Preflight-safe | `ScaleSVG` | Charts wrapper (raw visx collapses under preflight `svg` rules) |

Domain docs under `components/<domain>/<domain>.dsds.yaml` + `components/<domain>/api.yaml` (shape, axis, grid, tooltip, legend, responsive, heatmap, …).

## Name collisions

Charts `Text`/`Stack`/`Grid` = **visx**. Specs: `foundation/collisions.dsds.yaml`.

```ts
import { Stack as ViraStack } from '@viraui/react';
import { Stack as VisxStack, LinePath } from '@viraui/charts';
```

## Defaults & overrides

Specs: `foundation/defaults.dsds.yaml` + domain `api.yaml`. Override with same props:

```tsx
<LinePath data={data} x={…} y={…} stroke="var(--color-acid-40)" />
```

| Surface | Default paint |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Series stroke/fill | `--global-contrast` stroke + `--global-primary` fill for opaque marks (bar/point). Multi-series / area / radar → raw `--color-*-40` + translucent oklab alpha (24–28%); prefer raw ramp over `--highlight-*`. `Area`/`AreaClosed`: gradient + top edge default; stacked = translucent path + `LinePath` |
| Grid/axis line/ticks | `--global-contrast` |
| Axis/legend/annotation chrome labels | `--global-muted` |
| Point/series numbers & labels (`Text`) | `--global-foreground` |

Do **not** invent charts CSS token layer or package composed chart.

## Radar fill (hard rule)

Radar series area is always translucent — `fill="oklab(from <series-token> l a b / 24%)"`, 28% max for one series, 20–24% when series overlap. Track (webs/spokes) and series stroke stay full opacity. Never use `seriesFill` / `var(--global-primary)` / an opaque `--color-*-40` as polygon fill, and never whole-shape `opacity` (it fades the stroke too). Prefer `patterns/compose-radar-lines.dsds.yaml` when fills would still obscure crossing series.

## Mobile Cartesian (prefer)

On **mobile/narrow/touch**, all **Cartesian** charts (line, area, bar) prefer same Health-style shell — do **not** default to desktop floating tooltips:

1. Open `foundation/usage.dsds.yaml` + `patterns/compose-cartesian-mobile.dsds.yaml` (default shell; swap series mark only).
2. Selection readout **above** plot (eyebrow + value + unit + date).
3. Dense domain: scroll category axis; value axis sticky outside scrollport.
4. Less clutter: thin ticks/grids, scrubber + active mark; sticky touch selection (never clear on `pointerleave` for touch).

Desktop/wide hover cards stay on `compose-line`/`compose-area*`/`compose-bar*` + `TooltipWithBounds`.

## Compose (load patterns)

| Need | DSDS document |
| ---------------------------- | ---------------------------------------------------------------- |
| Line (desktop/wide hover) | `patterns/compose-line.dsds.yaml` |
| Mobile Cartesian (default) | `patterns/compose-cartesian-mobile.dsds.yaml` + `foundation/usage.dsds.yaml` |
| Area (single series) | `patterns/compose-area.dsds.yaml` |
| Area step | `patterns/compose-area-step.dsds.yaml` |
| Area overlapping + gradient | `patterns/compose-area-gradient.dsds.yaml` |
| Area stacked + legend | `patterns/compose-area-stacked.dsds.yaml` |
| Area 100% stacked/expand | `patterns/compose-area-stacked-expanded.dsds.yaml` |
| Area dense daily | `patterns/compose-area-dense.dsds.yaml` |
| Area with Y axis labels | `patterns/compose-area-axes.dsds.yaml` |
| Bar (simple vertical) | `patterns/compose-bar.dsds.yaml` |
| Bar horizontal | `patterns/compose-bar-horizontal.dsds.yaml` |
| Bar clustered/multiple | `patterns/compose-bar-multiple.dsds.yaml` |
| Bar stacked + legend | `patterns/compose-bar-stacked.dsds.yaml` |
| Bar tooltip body variants | `patterns/compose-bar-tooltip.dsds.yaml` |
| Bar value labels | `patterns/compose-bar-label.dsds.yaml` |
| Bar horizontal in-bar labels | `patterns/compose-bar-label-horizontal.dsds.yaml` |
| Bar mixed-color horizontal | `patterns/compose-bar-mixed-horizontal.dsds.yaml` |
| Bar mixed + active outline | `patterns/compose-bar-mixed.dsds.yaml` |
| Bar positive/negative | `patterns/compose-bar-negative.dsds.yaml` |
| Bar dense daily | `patterns/compose-bar-dense.dsds.yaml` |
| Pie (simple + tooltip) | `patterns/compose-pie.dsds.yaml` |
| Pie external value labels | `patterns/compose-pie-label.dsds.yaml` |
| Pie in-slice labels | `patterns/compose-pie-label-list.dsds.yaml` |
| Pie + legend | `patterns/compose-pie-legend.dsds.yaml` |
| Donut/center text | `patterns/compose-pie-donut.dsds.yaml` |
| Pie concentric rings | `patterns/compose-pie-stacked.dsds.yaml` |
| Pie interactive selection | `patterns/compose-pie-interactive.dsds.yaml` |
| Radar (spider + tooltip) | `patterns/compose-radar.dsds.yaml` |
| Radar vertex markers | `patterns/compose-radar-dots.dsds.yaml` |
| Radar stroke-only multi | `patterns/compose-radar-lines.dsds.yaml` |
| Radar value labels | `patterns/compose-radar-labels.dsds.yaml` |
| Radar grid variants | `patterns/compose-radar-grid.dsds.yaml` |
| Radar multi-series tooltip | `patterns/compose-radar-multiple.dsds.yaml` |
| Radar + legend | `patterns/compose-radar-legend.dsds.yaml` |
| Parent/window | `patterns/compose-responsive.dsds.yaml` + `components/responsive/responsive.dsds.yaml` + `components/responsive/api.yaml` |

Activity `compose-chart`/`responsive-size` in `activity-routing.yaml`. Responsive sizing: prefer `debounceTime={0}`; positive debounce only for many-chart/heavy UIs — ask if unsure (authority: `components/responsive/responsive.dsds.yaml` + `api.yaml`). CSS-capable part spacing (`LegendItem`/`LegendLabel` `margin`, tooltip padding, …): prefer `var(--space-*)` e.g. `margin="0 var(--space-s) 0 0"`; bare `px` only for fixed literals — plot `Group` margins stay numbers (authority: `foundation/usage.dsds.yaml` + `components/legend/legend.dsds.yaml` + `api.yaml`).

## Deferred

Brush, zoom, drag, bounds, voronoi, threshold, stats, wordcloud, network, sankey, chord, geo, xychart, hard-coded Gradient\* presets, shape `Link*` — import `@visx/*` directly. Specs: `foundation/exports.dsds.yaml`.

## A11y

Specs `foundation/a11y.dsds.yaml` + domain DSDS document (`accessibility`). Name chart; token contrast for tooltip/legend. Full APG → **viraui-a11y**.

## Related

- Layout around chart → `@viraui/react/specs` (`Stack`/`Surface`)
- First-time bootstrap charts ask → **viraui-setup** [bootstrap.md](../viraui-setup/bootstrap.md)
- Maintainer inventory: `vira-ui` `specs/017-charts-package/contracts/`
