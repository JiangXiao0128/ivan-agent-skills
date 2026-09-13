# star skin deployer (elevated) - ASCII only, paths derived from $env:USERPROFILE
$ErrorActionPreference = 'Stop'
$base   = Join-Path $env:USERPROFILE 'WorkBuddy\2026-09-12-13-40-17\_skin_build'
$log    = Join-Path $base 'deploy.log'
$src    = Join-Path $base 'new_app.asar'
$dst    = 'C:\Program Files\WorkBuddy\resources\app.asar'
$exe    = 'C:\Program Files\WorkBuddy\WorkBuddy.exe'
$bakDir = Join-Path $env:USERPROFILE 'WorkBuddy'

function Log([string]$m) {
  $line = "[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $m
  Add-Content -Path $log -Value $line -Encoding UTF8
}

$script:bak = $null
Log '================ star skin deploy START ================'
try {
  $isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
  Log "elevated=$isAdmin"
  if (-not $isAdmin) { throw 'not running elevated' }

  if (-not (Test-Path $src)) { throw "source asar not found: $src" }
  if (-not (Test-Path $dst)) { throw "target asar not found: $dst" }
  $srcLen = (Get-Item $src).Length
  Log "source=$src bytes=$srcLen"

  Log 'delaying 25s before closing WorkBuddy (lets the chat reply flush)'
  Start-Sleep -Seconds 25

  # ---- graceful shutdown, then force ----
  $p = Get-Process WorkBuddy -ErrorAction SilentlyContinue
  Log ("running WorkBuddy processes: " + (($p | Measure-Object).Count))
  foreach ($x in $p) { try { $x.CloseMainWindow() | Out-Null } catch {} }
  Start-Sleep -Seconds 6
  $p2 = Get-Process WorkBuddy -ErrorAction SilentlyContinue
  if ($p2) { $p2 | Stop-Process -Force; Log 'forced stop of remaining processes' }
  Start-Sleep -Seconds 4
  Log ("WorkBuddy still running: " + (((Get-Process WorkBuddy -ErrorAction SilentlyContinue) | Measure-Object).Count))

  # ---- backup ----
  if (-not (Test-Path $bakDir)) { New-Item -ItemType Directory -Path $bakDir | Out-Null }
  $ts  = Get-Date -Format 'yyyyMMdd_HHmmss'
  $script:bak = Join-Path $bakDir ("App_app.asar.bak.$ts")
  Copy-Item $dst $script:bak -Force
  Log ("backup=" + $script:bak + " bytes=" + (Get-Item $script:bak).Length)

  # ---- replace ----
  Copy-Item $src $dst -Force
  $newLen = (Get-Item $dst).Length
  Log "installed bytes=$newLen"
  if ($newLen -ne $srcLen) { throw "size mismatch after copy: $newLen vs $srcLen" }

  # ---- verify byte-for-byte ----
  $h1 = (Get-FileHash $src -Algorithm SHA256).Hash
  $h2 = (Get-FileHash $dst -Algorithm SHA256).Hash
  Log "sha256 src=$h1"
  Log "sha256 dst=$h2"
  if ($h1 -ne $h2) { throw 'sha256 mismatch: installed archive differs from build output' }

  # ---- sanity: skin marker present in installed archive ----
  $needle = [Text.Encoding]::ASCII.GetBytes('WORKBUDDY_SKIN')
  $sr = [IO.File]::OpenRead($dst)
  try {
    $bufSize = 1MB
    $buf = New-Object byte[] $bufSize
    $window = 32
    $tail = New-Object byte[] $window
    $found = $false
    $pos = 0
    while (($read = $sr.Read($buf, 0, $bufSize)) -gt 0) {
      for ($i = 0; $i -lt $read; $i++) {
        $b = $buf[$i]
        for ($k = $window - 1; $k -gt 0; $k--) { $tail[$k] = $tail[$k - 1] }
        $tail[0] = $b
        if ($pos -ge ($window - 1)) {
          $ok = $true
          for ($k = 0; $k -lt $window; $k++) { if ($tail[$window - 1 - $k] -ne $needle[$k]) { $ok = $false; break } }
          if ($ok) { $found = $true; break }
        }
        $pos++
      }
      if ($found) { break }
    }
  } finally { $sr.Close() }
  Log "skin marker WORKBUDDY_SKIN in installed archive: $found"
  if (-not $found) { throw 'skin marker not found in installed archive' }

  # ---- restart ----
  Start-Process -FilePath $exe
  Log 'WorkBuddy restarted'
  Log 'RESULT=PASS'
  Log '================ star skin deploy END =================='
}
catch {
  Log ("ERROR: " + $_.Exception.Message)
  Log ("STACK: " + $_.ScriptStackTrace)
  if ($script:bak -and (Test-Path $script:bak) -and (Test-Path $dst)) {
    try { Copy-Item $script:bak $dst -Force; Log 'rolled back to backup' } catch { Log 'rollback failed' }
  }
  Log 'RESULT=FAIL'
  Log '================ star skin deploy END =================='
  exit 1
}
