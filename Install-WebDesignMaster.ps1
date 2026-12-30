[CmdletBinding()]
param(
    [switch]$VerifySourcesOnly,
    [string]$SkillsDir = (Join-Path $HOME '.agents\skills')
)

$ErrorActionPreference = 'Stop'
$source = Join-Path $PSScriptRoot 'skills\web-design-master'
$manifestFile = Join-Path $PSScriptRoot 'manifest.sha256.json'
# Windows PowerShell 5.1 returns a JSON array as one pipeline object.
# Assign first, then normalize the array in a separate expression.
$parsedManifest = ConvertFrom-Json -InputObject (Get-Content -LiteralPath $manifestFile -Raw)
$manifest = @($parsedManifest)
if ($manifest.Count -lt 8) { throw 'Incomplete source manifest.' }
$seenPaths = @{}
foreach ($entry in $manifest) {
    $relative = [string]$entry.path
    if (-not $relative -or $seenPaths.ContainsKey($relative)) { throw "Missing or duplicate manifest path: $relative" }
    if ([string]$entry.sha256 -notmatch '^[0-9a-fA-F]{64}$') { throw "Invalid manifest hash: $relative" }
    $seenPaths[$relative] = $true
}

function Confirm-SkillTree([string]$Root) {
    $files = @(Get-ChildItem -LiteralPath $Root -File -Recurse -Force)
    if ($files.Count -ne $manifest.Count) { throw "File count mismatch at $Root" }
    foreach ($entry in $manifest) {
        $relative = [string]$entry.path
        if ($relative -notmatch '^[A-Za-z0-9._-]+(/[A-Za-z0-9._-]+)*$' -or ($relative -split '/') -contains '..' -or ($relative -split '/') -contains '.') {
            throw "Unsafe manifest path: $relative"
        }
        $file = Join-Path $Root ($relative.Replace('/', '\'))
        if (-not (Test-Path -LiteralPath $file -PathType Leaf)) { throw "Missing file: $relative" }
        if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $entry.sha256) { throw "Hash mismatch: $relative" }
    }
}

Confirm-SkillTree $source
Write-Host "Verified $($manifest.Count) source files."
if ($VerifySourcesOnly) { return }

$destination = Join-Path $SkillsDir 'web-design-master'
if (Test-Path -LiteralPath $destination) {
    Confirm-SkillTree $destination
    Write-Host "[PRESENT] Matching installation: $destination"
    return
}

# Stage and verify beside the destination, then move without replacing any existing path.
New-Item -ItemType Directory -Path $SkillsDir -Force | Out-Null
$staging = Join-Path $SkillsDir ('web-design-master.stage-' + [Guid]::NewGuid().ToString('N'))
Copy-Item -LiteralPath $source -Destination $staging -Recurse
Confirm-SkillTree $staging
if (Test-Path -LiteralPath $destination) { throw "Destination appeared during installation. Staged files retained at $staging" }
[System.IO.Directory]::Move($staging, $destination)
Confirm-SkillTree $destination
Write-Host "[INSTALLED] web-design-master: $destination"
Write-Host 'Refresh skills or reopen your coding assistant. No hooks or network operations were performed.'
