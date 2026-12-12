#!/usr/bin/env bash
# Copies Agent-Teams skills into a harness's skills folder, for tools that read plain skill folders
# instead of plugins (Antigravity; Codex can also use its plugin marketplace, see guides/install.md).
#   bash tools/install-skills.sh antigravity                      every team's skills
#   bash tools/install-skills.sh codex design-team toolkit        just these teams
# Update: git pull in this clone, then run it again. Each copied folder carries an .agent-teams marker,
# so a rerun replaces only folders this script put there and never touches a skill you added yourself.
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
harness="${1:-}"; shift || true
case "$harness" in
  antigravity) dest="$HOME/.gemini/config/skills" ;;
  codex)       dest="$HOME/.agents/skills" ;;
  *) echo "usage: bash tools/install-skills.sh antigravity|codex [team ...]" >&2; exit 1 ;;
esac
teams=("$@")
[ ${#teams[@]} -eq 0 ] && teams=(toolkit dev-team design-team media-team forge)
commit="$(git -C "$root" rev-parse --short HEAD 2>/dev/null || echo unknown)"
mkdir -p "$dest"
n=0
for t in "${teams[@]}"; do
  [ -d "$root/plugins/$t/skills" ] || { echo "install-skills: no team $t" >&2; exit 1; }
  for s in "$root/plugins/$t/skills"/*/; do
    [ -f "$s/SKILL.md" ] || continue
    name="$(basename "$s")"
    if [ -e "$dest/$name" ] && [ ! -f "$dest/$name/.agent-teams" ]; then
      echo "install-skills: skipped $name, a skill of yours already has that name"; continue
    fi
    rm -rf "$dest/$name"
    cp -R "$s" "$dest/$name"
    printf 'agent-teams %s %s\n' "$t" "$commit" > "$dest/$name/.agent-teams"
    n=$((n + 1))
  done
done
echo "install-skills: $n skills from Agent-Teams $commit in $dest"
