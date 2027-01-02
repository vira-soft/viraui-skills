# High-risk composition

**When to read:** Field ownership, Dialog / Popover / Menu / Toast / ToggleGroup / Select / Combobox / Autocomplete / OTPField / NumberField trees, or any compound assembly before inventing parts.

Canonical **shapes** only. Full props/defaults → DSDS document `components/<id>/<id>.dsds.yaml` + `api.yaml` + types verify. Prefer high-level parts (`Sheet`, `Popup`, `Banner`) over reimplementing Portal/Positioner.

Lower-risk (`Accordion`, `Disclosure`, `Grid`, `Masonry`, `Skeleton`, `Tabs`, `Tooltip`, `Gauge`): follow the surface DSDS document + `api.yaml` (`Tooltip.Provider` shared delay; grouped adjacent triggers → `Tooltip.createHandle` + payload so Content morphs, no close/reopen flash; `Skeleton.Overlay` child-sized placeholders — zero layout shift, wrap real Title/Text/Button/Surface trees ([layout-shift.md](layout-shift.md)); `Disclosure` = `Trigger` + `Panel` one section — not Accordion; `Gauge` = round domain root + SVG parts, optional `GaugeControl` — linear ranges stay `Slider`). Overlay enter/exit → **viraui-motion**.

`BreakpointsProvider` / `DirectionProvider` **opt-in**, not Dialog/Tooltip/Toast overlay shell. Discipline (CSS `@media`/`@container` first + shared em map, `useBreakpoints` structure/props, RTL + `dir` on `html`, Stack flex vs LTR/RTL) → [responsive.md](responsive.md) → `breakpoints` / `direction-provider` DSDS documents + `api.yaml`.

## Field ownership

`Field` from `@base-ui/react`, not `@viraui/react`. `Textfield` (unless `controlOnly`), `Textarea`, `Select`, `Combobox`, `Autocomplete`, `OTPField`, `NumberField` own `Field.Root` — never double-wrap.

Standalone `Checkbox` validation needs Base UI Field:

```tsx
import { Field } from '@base-ui/react';
import { Checkbox } from '@viraui/react';

<Field.Root name="terms">
  <Checkbox label="Accept terms" />
</Field.Root>;
```

`Fieldset` only when choice group needs shared legend, description, or error. No shared group copy → `RadioGroup` / `CheckboxGroup` may sit in `Field.Root` directly.

### Custom field labels

`Textfield`, `Textarea`, `Select`, `Combobox`, `Autocomplete` render `label` via internal `FieldLabel` (`Text` `size="s"` `weight="semibold"`). Prefer string for plain text.

Side action / badge / rich row (e.g. “Forgot password?”)? Pass ReactNode. Match plain-label title with public `Text` `size="s"` `weight="semibold"`. Extra bits own size/tone (link → `size="xs"`). Layout: `Stack` row + `hAlign="space-between"` + cluster gap `s`. Do **not** import `FieldLabel`. No label CSS. Confirm in surface `patterns` / `usage` / `props`.

```tsx
<Textfield
  type="password"
  label={
    <Stack render={<span />} direction="row" hAlign="space-between" columnGap="s" vAlign="center">
      <Text size="s" weight="semibold">
        Password
      </Text>
      <Text render={<a href="#forgot" />} size="xs">
        Forgot password?
      </Text>
    </Stack>
  }
/>
```

## Dialog

Root indent shell = bootstrap — **viraui-setup** [bootstrap.md](../viraui-setup/bootstrap.md) / [frameworks.md](../viraui-setup/frameworks.md). Exact parts → `components/dialog/dialog.dsds.yaml` + `components/dialog/api.yaml`.

```tsx
<Dialog.Provider>
  <Dialog.IndentBackground />
  <Dialog.Indent>
    <main>
      <Dialog>
        <Dialog.Trigger render={<Button>Open settings</Button>} />
        <Dialog.Sheet title="Settings" description="Manage preferences">
          {/* body */}
          <Dialog.Close render={<Button variant="secondary">Done</Button>} />
        </Dialog.Sheet>
      </Dialog>
    </main>
  </Dialog.Indent>
</Dialog.Provider>
```

Indent optional. Without effect: `Dialog`, `Trigger`, required-title `Sheet`, optional `Close`. Nested `Dialog` inside `Sheet` = drill-down. Non-modal: confirm props in the DSDS document + `api.yaml` (no invented `showBackdrop`).

## Popover

Styled sheet:

```tsx
<Popover>
  <Popover.Trigger render={<Button>Options</Button>} />
  <Popover.Sheet title="Options" description="Choose an action">
    {/* body */}
    <Popover.Close render={<Button variant="secondary">Close</Button>} />
  </Popover.Sheet>
</Popover>
```

Sheet Surface: `hPadding` / `vPadding` / `radius` (defaults `l` / `l` / `l`). Padding floors stay those props; used padding grows to `max(floor, adjacentRadius * 0.35)` so the header clears large corners. Unstyled sheet owns chrome + accessible heading — `components/popover` DSDS document + `api.yaml`. Detached/multiple triggers: `Popover.createHandle()` when documented. Don't invent non-public parts (e.g. `Popover.Arrow`).

## Menu

```tsx
<Menu>
  <Menu.Trigger render={<Button>Sort</Button>} />
  <Menu.Popup>
    <Menu.RadioGroup defaultValue="asc" label="Order">
      <Menu.RadioItem value="asc">Ascending</Menu.RadioItem>
      <Menu.RadioItem value="desc">Descending</Menu.RadioItem>
    </Menu.RadioGroup>
  </Menu.Popup>
</Menu>
```

Don't wrap `Menu` in `Popover` — Menu owns portal, positioning, keyboard. Confirm parts in the `components/menu` DSDS document + `api.yaml`.

## Context Menu

Pointer / long-press / host context commands. Open host can be almost any region (`Trigger` default `div`; `render` allowed). Keep the same actions on a visible control — Context Menu is enhancement-only.

```tsx
<ContextMenu>
  <ContextMenu.Trigger>
    <Surface hPadding="m" vPadding="m">
      <Text>Project card</Text>
    </Surface>
  </ContextMenu.Trigger>
  <ContextMenu.Popup>
    <ContextMenu.Item>Rename</ContextMenu.Item>
    <ContextMenu.Item>Duplicate</ContextMenu.Item>
  </ContextMenu.Popup>
</ContextMenu>
```

Do not mix `Menu.*` parts into a Context Menu tree. Do not wrap `ContextMenu` in `Popover` — Popup already owns portal and positioning. Confirm parts in the `components/context-menu` DSDS document + `api.yaml`.

## SplitButton

Default action beside a related overlay. Chrome (`size` / `variant` / `radius` / pair `disabled` / `fullWidth`) lives on `SplitButton`. The opener is `SplitButton.Trigger` for both overlays. Do not wrap `SplitButton.Trigger` in `Menu.Trigger` or `Popover.Trigger`. Command lists use Menu; free-layout content uses Popover.

```tsx
<SplitButton>
  <SplitButton.Action>Save</SplitButton.Action>
  <Menu>
    <SplitButton.Trigger aria-label="More save options" />
    <Menu.Popup align="end" side="bottom">
      <Menu.Item>Save as draft</Menu.Item>
      <Menu.Item>Save as template</Menu.Item>
    </Menu.Popup>
  </Menu>
</SplitButton>
```

```tsx
<SplitButton>
  <SplitButton.Action>Share</SplitButton.Action>
  <Popover>
    <SplitButton.Trigger aria-label="More share options" />
    <Popover.Sheet align="end" description="Send this document" side="bottom" title="Share">
      <Stack rowGap="m">
        <Text render={<p />}>Copy a link or invite a teammate.</Text>
        <Popover.Close render={<Button variant="flat">Done</Button>} />
      </Stack>
    </Popover.Sheet>
  </Popover>
</SplitButton>
```

One action only → `Button`. Overflow with no default action → `Menu` + `Menu.Trigger` + `IconButton`. Standalone Popover with no default action → `Popover`. Do not fake the pair with two unrelated buttons. Do not put both overlays in one pair. Confirm parts in the `components/split-button` DSDS document + `api.yaml`.

## Toast

Root `Toast.Provider` + viewport mapping = bootstrap — **viraui-setup**. Manager / Banner shapes:

```tsx
const toastManager = Toast.createToastManager();

function ToastRegion() {
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport>
        {toasts.map((toast) => (
          <Toast.Banner key={toast.id} description={toast.description} toast={toast} />
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

<Toast.Provider toastManager={toastManager}>
  <App />
  <ToastRegion />
</Toast.Provider>;

toastManager.add({ title: 'Saved', description: 'Changes stored.' });
```

Anchored / action children → `components/toast` DSDS document + `api.yaml`. Viewport alone renders nothing — map manager toasts → `Toast.Banner`.

## ToggleGroup

```tsx
<ToggleGroup aria-label="Editor options">
  <ToggleButton aria-label="Pin" restingIcon={<Pin />} value="pin" />
  <ToggleButton aria-label="Mute" restingIcon={<Mute />} value="mute" />
</ToggleGroup>
```

Each item: distinct `value`, icon slot, accessible name. Never `ToggleButton` children.

## OTPField

Compound `OTPField` / `Input` / `Separator` (no public `.Root`). One Field for label/helper. Exactly `length` Inputs — no auto-spawn. Default slots = Textfield `controlOnly`; host always native `input` (no Input `render`). Group via Stack + `Separator`. Equal-grow via `fullWidth`. Invalid+dirty (and `onValueInvalid`) = built-in one-shot slot wiggle — keep error copy. Remaining-slot names → `components/otp-field` DSDS document + `api.yaml`.

```tsx
<OTPField length={6} label="Verification code">
  <OTPField.Input />
  <OTPField.Input />
  <OTPField.Input />
  <OTPField.Input />
  <OTPField.Input />
  <OTPField.Input />
</OTPField>
```

## NumberField

Single public `NumberField` (no `.Root` / `.Input`). Owns Base UI value/bounds/`name`, Field chrome, steppers, scrub, width. Don't export Group/Decrement/Increment/ScrubArea. Placement / scrub / `fullWidth` (input grows, steppers compact) → `components/number-field` DSDS document + `api.yaml`.

```tsx
<NumberField defaultValue={100} name="amount" label="Amount" description="Local currency." />
```

## Select, Combobox, and Autocomplete

All own field chrome. Don't add `Field.Root`. Select keeps baked trigger/list. Combobox composed flat — **no `InputGroup`**:

- Simple: `Combobox` → `Input` (`showClear` + `clearLabel`) + `Popup` → `Empty` + `List` render-fn → `Item`. Prefer `showClear` over `Clear` sibling.
- Multiple: `Combobox` `multiple` → `Chips` → `Value`→`Chip`/`ChipRemove` + `Input` + `Popup`/`List`.
- Groups: `Collection` inside `Group`.
- Button-as-trigger: `Trigger`+`Value`; `Input` inside `Popup`.
- Filter needs `List` render-fn or `Collection`.

Parts (`Input` / `Trigger` / `Clear` / `Icon` / `Value` / `Chips` / `Popup` / `List` / `Empty` / `Status` / `Item` / `Collection` / `Group`…) — Popup bakes Portal+Positioner; pass product aria on ChipRemove/Chips/Trigger (and `Clear` when used; icon-only; main-control when no Field label). Root aria names field Input + List only — not Trigger. Autocomplete still bakes empty/status. Confirm parts in the DSDS document + `api.yaml` — don't invent Portal/Positioner/Backdrop/Arrow/Row/`InputGroup`.

```tsx
<Select label="Status">
  <Select.Option value="open">Open</Select.Option>
</Select>

<Combobox label="Fruit" items={fruits}>
  <Combobox.Input placeholder="e.g. Apple" showClear clearLabel="Clear selection" />
  <Combobox.Popup>
    <Combobox.Empty>No fruits found.</Combobox.Empty>
    <Combobox.List>
      {(fruit) => (
        <Combobox.Item key={fruit} value={fruit}>
          {fruit}
        </Combobox.Item>
      )}
    </Combobox.List>
  </Combobox.Popup>
</Combobox>

<Autocomplete label="Tag" empty="No tags found">
  <Autocomplete.Item value="feature">feature</Autocomplete.Item>
</Autocomplete>
```

## Validation loop

1. Open specs `patterns` / `usage` + types for compound.
2. Diff planned parts vs DSDS document + `api.yaml` — stop on undocumented names.
3. DSDS `refs` links an upstream Base UI API → open that Base UI API for pass-through (Vira may wrap/regroup) — [discovery.md](discovery.md). Unsure → ask.
4. Confirm Field ownership (no double-wrap; Base UI `Field` when required).
5. Confirm overlay titles / names; omit dup widget ARIA — [accessibility.md](accessibility.md).
6. Enter/exit motion → **viraui-motion** hub + one ref.

## Gotchas

- Invented parts (`Dialog.Body`, `Popover.Arrow`, `showBackdrop`, Combobox `InputGroup`).
- Double-wrapping Textfield/Select/Combobox/Autocomplete/OTPField/NumberField in `Field.Root`.
- Importing `Field` from `@viraui/react`.
- Importing internal `FieldLabel` or inventing label CSS for rich labels — ReactNode `label` + `Text` matching FieldLabel (`s` / `semibold`).
- Wrapping `Menu` in `Popover`.
- `ToggleButton` / icon-only controls with `children`.
- Toast viewport without mapping toasts → `Banner`.
- Copying APG sample roles onto Dialog/Popover parts.
- Skipping required styled `Sheet` `title` when the DSDS document requires it.

Routing → [component-matrix.md](component-matrix.md). Props → [discovery.md](discovery.md) → DSDS document + `api.yaml`.
