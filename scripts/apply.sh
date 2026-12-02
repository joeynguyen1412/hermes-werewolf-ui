#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
HERMES_HOME="${HERMES_HOME:-$HOME/.hermes}"
DESKTOP_DIR="$HERMES_HOME/hermes-agent/apps/desktop"
THEMES_DIR="$DESKTOP_DIR/src/themes"
PRESETS_FILE="$THEMES_DIR/presets.ts"
STYLES_FILE="$DESKTOP_DIR/src/styles.css"

if [ ! -d "$DESKTOP_DIR" ]; then
  echo "Error: Hermes Desktop source not found at $DESKTOP_DIR" >&2
  exit 1
fi

echo "→ Installing werewolf-ui theme files..."
cp "$REPO_DIR/theme/werewolf-theme.ts" "$THEMES_DIR/werewolf-theme.ts"
cp "$REPO_DIR/theme/werewolf.css" "$DESKTOP_DIR/src/werewolf.css"
mkdir -p "$HERMES_HOME/skins"
cp "$REPO_DIR/skin/werewolf.yaml" "$HERMES_HOME/skins/werewolf.yaml"

if [ -d "$REPO_DIR/components" ] && [ -n "$(find "$REPO_DIR/components" -type f 2>/dev/null)" ]; then
  echo "→ Installing werewolf-ui component overrides..."
  cp -R "$REPO_DIR/components/." "$DESKTOP_DIR/src/components/"
fi

echo "→ Registering werewolf theme in presets.ts & styles.css..."
python3 - "$PRESETS_FILE" "$STYLES_FILE" <<'PY'
import sys
from pathlib import Path

presets_path = Path(sys.argv[1])
styles_path = Path(sys.argv[2])

presets = presets_path.read_text(encoding="utf-8")
if "./werewolf-theme" not in presets:
    presets = presets.replace(
        "import { THEME_PRESET_PALETTES } from '@hermes/shared'",
        "import { THEME_PRESET_PALETTES } from '@hermes/shared'\nimport { werewolfTheme } from './werewolf-theme'",
        1,
    )
if "werewolf: werewolfTheme" not in presets:
    presets = presets.replace(
        "export const BUILTIN_THEMES: Record<string, DesktopTheme> = {\n",
        "export const BUILTIN_THEMES: Record<string, DesktopTheme> = {\n  werewolf: werewolfTheme,\n",
        1,
    )
presets = presets.replace("export const DEFAULT_SKIN_NAME = 'nous'", "export const DEFAULT_SKIN_NAME = 'werewolf'")
presets_path.write_text(presets, encoding="utf-8")

styles = styles_path.read_text(encoding="utf-8")
if "./werewolf.css" not in styles:
    styles = styles.replace(
        "@import '@vscode/codicons/dist/codicon.css';",
        "@import '@vscode/codicons/dist/codicon.css';\n@import './werewolf.css';",
        1,
    )
    styles_path.write_text(styles, encoding="utf-8")
PY

echo "→ Rebuilding Hermes Desktop app..."
HERMES_BIN="${HERMES_BIN:-$HOME/.local/bin/hermes}"
if [ ! -x "$HERMES_BIN" ]; then
  HERMES_BIN="$(command -v hermes)"
fi

# Quit running Hermes.app before replacing bundle
if pgrep -f "/Applications/Hermes.app/Contents/MacOS/Hermes" >/dev/null 2>&1; then
  osascript -e 'tell application "Hermes" to quit' 2>/dev/null || true
  sleep 1
fi

"$HERMES_BIN" desktop --build-only --force-build

echo "→ Rebuilding Hermes Webapp..."
"$HERMES_BIN" webapp --build-only --force-build

# Ensure /Applications/Hermes.app is updated on macOS
REBUILT_APP="$DESKTOP_DIR/release/mac-arm64/Hermes.app"
if [ -d "$REBUILT_APP" ] && [ "$(uname -s)" = "Darwin" ]; then
  echo "→ Updating /Applications/Hermes.app..."
  rm -rf /Applications/Hermes.app
  ditto "$REBUILT_APP" /Applications/Hermes.app
fi

echo "✓ Done! Launch Hermes.app and select 'Werewolf' in Settings → Appearance (it is also the default)."
