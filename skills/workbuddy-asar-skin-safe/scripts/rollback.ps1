# star skin rollback (elevated) - restores the newest app.asar backup
$ErrorActionPreference = 'Stop'
$log    = Join-Path $env:USERPROFILE 'WorkBuddy\2026-09-12-13-40-17\_skin_build\rollback.log'
$dst    = 'C:\Program Files\WorkBuddy\resources\app.asar'
$bakDir = Join-Path $env:USERPROFILE 'WorkBuddy'
$exe    = 'C:\Program Files\WorkBuddy\WorkBuddy.exe'

function Log([string]$m) {
  Add-Content -Path $log -Value ("[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $m) -Encoding UTF8
}

Log '================ rollback START ================'
try {
  $isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
  if (-not $isAdmin) { throw 'run this in an elevated terminal' }

  $bak = Get-ChildItem (Join-Path $bakDir 'App_app.asar.bak.*') -ErrorAction Stop |
         Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if (-not $bak) { throw "no backup found in $bakDir" }
  Log ("restoring " + $bak.FullName + " bytes=" + $bak.Length)

  Get-Process WorkBuddy -ErrorAction SilentlyContinue | ForEach-Object { try { $_.CloseMainWindow() | Out-Null } catch {} }
  Start-Sleep -Seconds 5
  Get-Process WorkBuddy -ErrorAction SilentlyContinue | Stop-Process -Force
  Start-Sleep -Seconds 3

  Copy-Item $bak.FullName $dst -Force
  Log ("installed bytes=" + (Get-Item $dst).Length)

  Start-Process -FilePath $exe
  Log 'WorkBuddy restarted'
  Log 'RESULT=PASS'
}
catch { Log ("ERROR: " + $_.Exception.Message); Log 'RESULT=FAIL' }
Log '================ rollback END =================='
