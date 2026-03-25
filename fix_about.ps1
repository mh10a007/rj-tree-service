$file = "src\components\AboutUs.tsx"
$lines = Get-Content $file -Encoding UTF8
$cutAt = -1
$count = 0
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match "^const fadeInUp") {
    $count++
    if ($count -eq 2) { $cutAt = $i; break }
  }
}
if ($cutAt -gt 0) {
  $kept = $lines[0..($cutAt - 2)]
  [System.IO.File]::WriteAllLines((Resolve-Path $file).Path, $kept)
  Write-Host "Trimmed to $($kept.Count) lines"
}
else {
  Write-Host "Not found"
}
