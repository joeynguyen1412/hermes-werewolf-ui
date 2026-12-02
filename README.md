# hermes-werewolf-ui

Custom UI theme & styling overrides for **Hermes Agent** (Desktop, Web & CLI), built from [werewolf-ui](https://github.com/joeynguyen1412/werewolf-ui) design tokens.

## Visual Direction
- **Minimal monochrome-first palette**: `#0a0a0a` / `#111111` (dark) and `#ffffff` / `#fafafa` (light), derived directly from `@werewolf-ui/tokens`.
- **Typography**: `Geist` for UI text and `JetBrains Mono` for code/terminal.
- **Restrained structure**: 1px borders (`#262626` dark / `#e5e5e5` light), minimal shadows, `12px`/`16px` radius scale.

## Structure
- `theme/werewolf-theme.ts` — Hermes Desktop & Webapp theme preset (`DesktopTheme`).
- `theme/werewolf.css` — Scoped CSS overrides (`:root[data-hermes-theme="werewolf"]`).
- `skin/werewolf.yaml` — Hermes CLI/Web/Desktop skin (`~/.hermes/skins/werewolf.yaml`).
- `components/` — Optional component overrides copied into `apps/desktop/src/components/` (e.g. `components/ui/button.tsx`).
- `scripts/apply.sh` — Injects the theme, CSS, and component overrides into `~/.hermes/hermes-agent/apps/desktop`, rebuilds both **Desktop (`Hermes.app`)** and **Webapp (`dist-webapp`)**.
- `scripts/revert.sh` — Reverts `hermes-agent` back to stock UI.

## Usage

Apply (or re-apply after running `hermes update`):

```bash
./scripts/apply.sh
```

Revert to stock Hermes UI:

```bash
./scripts/revert.sh
```
