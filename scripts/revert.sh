#!/usr/bin/env bash
set -euo pipefail

HERMES_HOME="${HERMES_HOME:-$HOME/.hermes}"
REPO_DIR="$HERMES_HOME/hermes-agent"
DESKTOP_DIR="$REPO_DIR/apps/desktop"

echo "→ Reverting werewolf-ui changes in $REPO_DIR..."
rm -f "$DESKTOP_DIR/src/themes/werewolf-theme.ts" "$DESKTOP_DIR/src/werewolf.css" "$HERMES_HOME/skins/werewolf.yaml"
git -C "$REPO_DIR" checkout -- apps/desktop/src/themes/presets.ts apps/desktop/src/styles.css apps/desktop/src/components 2>/dev/null || true

echo "✓ Reverted. Run 'hermes desktop --build-only --force-build' to rebuild the original UI."
