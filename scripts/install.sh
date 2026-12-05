#!/usr/bin/env bash
set -euo pipefail

TARGET="${1:-antigravity}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"

case "$TARGET" in
  antigravity) DEST="$HOME/.gemini/config/skills" ;;
  claude)      DEST="$HOME/.claude/skills" ;;
  project)     DEST="$(pwd)/.agents/skills" ;;
  *)
    echo "Usage: $0 [antigravity|claude|project]"
    exit 1
    ;;
esac

mkdir -p "$DEST"
cp -R "$REPO_ROOT/skills/." "$DEST/"
echo "Installed Roblox Studio AI skills into: $DEST"
