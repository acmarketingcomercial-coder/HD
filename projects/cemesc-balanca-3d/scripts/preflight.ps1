# Windows PowerShell execution from this project folder.
$ErrorActionPreference = 'Continue'
$ProjectRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
Set-Location $ProjectRoot
Write-Host "CEMESC BALANCA preflight, local project: $ProjectRoot"
foreach ($name in @('git','node','npm','python','ffmpeg','ffprobe','blender')) {
  $cmd=Get-Command $name -ErrorAction SilentlyContinue
  if ($null -eq $cmd) { Write-Warning "$name not detected in PATH" }
  else {
    Write-Host "$name => $($cmd.Source)"
    try {
      if ($name -eq 'ffmpeg' -or $name -eq 'ffprobe') { & $name -version 2>&1 | Select-Object -First 1 }
      elseif ($name -eq 'blender') { & blender -b --version 2>&1 | Select-Object -First 1 }
      else { & $name --version 2>&1 | Select-Object -First 1 }
    } catch { Write-Warning "Unable to execute $name : $_" }
  }
}
if (Get-Command git -ErrorAction SilentlyContinue) {
  git status --short
  git branch --show-current
}
if (Get-Command python -ErrorAction SilentlyContinue) { python scripts/verify_assets.py }
if (Test-Path assets/private/narracao_v03_fornecida_pendente_conferencia.mp3) { Write-Host 'User-supplied narration found (81.3975s). MUST listen, compare literally with V03 copy and confirm voice licensing.' }
else { Write-Warning 'Supplied V03 narration not found. Check V2 ZIP import. Do not claim final voice approved.' }
Write-Host 'Preflight completed (warnings above are not automatic approvals).'
