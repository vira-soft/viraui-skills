# viraui-skills

Agent skills for consuming and building with ViraUI. Install with the open [skills](https://github.com/vercel-labs/skills) CLI — no project dependency.

## Install

```bash
npx skills add vira-soft/viraui-skills
```

## Update

On first `viraui-*` hub load each chat, agents run an **update gate**: `npx skills check --source vira-soft/viraui-skills`, ask before applying (never `-y` / silent update), then:

```bash
npx skills update --source vira-soft/viraui-skills
```

Manual refresh anytime:

```bash
npx skills check --source vira-soft/viraui-skills
npx skills update --source vira-soft/viraui-skills
```

## Skills

Each skill is a thin `SKILL.md` action hub plus sibling reference markdown files. Skills are **routers**: they teach index-first discovery against the installed package — they do not embed component encyclopedias.

| Skill            | Action      | Purpose                                                                                                                                                   |
| ---------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `viraui-setup`   | Setup       | Bootstrap imports, theme CSS, tokens, preflight, `@viraui/foundation` presets, framework entry                                                            |
| `viraui-design`  | Consume     | Index-first compose via `@viraui/react/specs/*`, layout discipline, CLS/layout-shift prevention + hunt, consumer `data-*`                                 |
| `viraui-motion`  | Motion      | Tokens, functional vs evocative, gestures/PWA, choreography — six ways (review, audit, find, remove, interrupt, performance) on Vira parts and custom CSS |
| `viraui-a11y`    | APG audit   | Structured APG validation when the user asks for an a11y audit or keyboard/SR debug                                                                       |
| `viraui-breakui` | Data stress | Worst-case realistic data, Demo/Worst harness, edge-case overflow reports — not ordinary compose                                                          |
| `viraui-explore` | Explore     | Explicit only — divergent Vira-native variants behind a picker; riff/keep promote                                                                         |

After your app installs `@viraui/react`, agents read package specs from `node_modules`:

- `@viraui/react/specs/PROTOCOL.md`
- `@viraui/react/specs/index.yaml` + `activity-routing.yaml`
- `@viraui/react/specs/components/<id>/<id>.dsds.yaml` + generated `api.yaml`
- `@viraui/react/specs/foundation/*.dsds.yaml`

On disk: `node_modules/@viraui/react/dist/specs/…`. Types/source verify after DSDS documents + `api.yaml` — never first discovery via shell-parse of `dist/components/**` or `*.d.ts`.

## Map drift check

`component-matrix.md`, `vira-map.md`, and `charts.md` ids must match the generated `index.yaml` of the installed/built package. Run:

```bash
pnpm run check:spec-maps
# or point at explicit indexes:
node scripts/check-spec-maps.mjs --react-index path/to/react/index.yaml --charts-index path/to/charts/index.yaml
```

The script auto-discovers `node_modules/@viraui/{react,charts}/dist/specs/index.yaml`. When this repo is the `vira-ui` submodule `packages/viraui-skills`, it also looks at sibling `../react` and `../charts` dist specs. A standalone clone beside the monorepo still finds `../vira-ui/packages/*/dist/specs/index.yaml`. It skips a package only when no index can be found; an explicit missing `--*-index` path fails.

`viraui-design` auto-loads on UI task fit even when the user never names the skill; when it composes a screen it loads `viraui-motion` (hub, then matching ref). `viraui-setup` loads for setup/bootstrap symptoms only; `viraui-a11y` loads on audit/debug ask (or from `viraui-design` accessibility). `viraui-breakui` loads on stress-test / worst-case data asks — not on ordinary compose.

## Docs

Authoring contract (in `vira-ui`): [skills-package.md](https://github.com/vira-soft/vira-ui/blob/main/docs/skills-package.md)
