# Copies Agent-Teams skills into a harness's skills folder on Windows (PowerShell), for tools that read
# plain skill folders instead of plugins (Antigravity; Codex can also use its plugin marketplace).
#   powershell -ExecutionPolicy Bypass -File tools\install-skills.ps1 antigravity
#   powershell -ExecutionPolicy Bypass -File tools\install-skills.ps1 codex design-team toolkit
# Update: git pull in this clone, then run it again. Each copied folder carries an .agent-teams marker,
# so a rerun replaces only folders this script put there and never touches a skill you added yourself.
param([Parameter(Mandatory = $true)][ValidateSet('antigravity', 'codex')][string]$Harness,
      [Parameter(ValueFromRemainingArguments = $true)][string[]]$Teams)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$dest = if ($Harness -eq 'antigravity') { Join-Path $env:USERPROFILE '.gemini\config\skills' } else { Join-Path $env:USERPROFILE '.agents\skills' }
if (-not $Teams -or $Teams.Count -eq 0) { $Teams = @('toolkit', 'dev-team', 'design-team', 'media-team', 'forge') }
$commit = try { (git -C $root rev-parse --short HEAD) } catch { 'unknown' }
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$n = 0
foreach ($t in $Teams) {
  $skills = Join-Path $root "plugins\$t\skills"
  if (-not (Test-Path $skills)) { throw "install-skills: no team $t" }
  foreach ($s in Get-ChildItem -Directory $skills) {
    if (-not (Test-Path (Join-Path $s.FullName 'SKILL.md'))) { continue }
    $target = Join-Path $dest $s.Name
    if ((Test-Path $target) -and -not (Test-Path (Join-Path $target '.agent-teams'))) {
      Write-Host "install-skills: skipped $($s.Name), a skill of yours already has that name"; continue
    }
    if (Test-Path $target) { Remove-Item -Recurse -Force $target }
    Copy-Item -Recurse $s.FullName $target
    Set-Content -Path (Join-Path $target '.agent-teams') -Value "agent-teams $t $commit"
    $n++
  }
}
Write-Host "install-skills: $n skills from Agent-Teams $commit in $dest"
