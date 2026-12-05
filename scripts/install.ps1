param(
  [ValidateSet("antigravity", "claude", "project")]
  [string]$Target = "antigravity"
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
$SourceSkills = Join-Path $RepoRoot "skills"

switch ($Target) {
  "antigravity" { $Dest = Join-Path $HOME ".gemini\config\skills" }
  "claude"      { $Dest = Join-Path $HOME ".claude\skills" }
  "project"     { $Dest = Join-Path (Get-Location) ".agents\skills" }
}

New-Item -ItemType Directory -Force -Path $Dest | Out-Null
Copy-Item -Path (Join-Path $SourceSkills "*") -Destination $Dest -Recurse -Force
Write-Host "Installed Roblox Studio AI skills into: $Dest" -ForegroundColor Green
