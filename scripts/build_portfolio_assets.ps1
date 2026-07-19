$ErrorActionPreference = "Stop"

$ffmpeg = "C:\Program Files\Topaz Labs LLC\Topaz Video AI BETA\ffmpeg.exe"
$python = "C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
$desktopRoot = "C:\Users\Administrator\Desktop"
$anchor = Get-ChildItem -LiteralPath $desktopRoot -Recurse -File -Filter "The Chosen One-EP01.mp4" |
  Sort-Object { $_.FullName.Split("\").Count } -Descending |
  Select-Object -First 1
if (-not $anchor) {
  throw "Could not locate the portfolio source folder"
}
$sourceRoot = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $anchor.FullName))
$projectRoot = Split-Path -Parent $PSScriptRoot
$mediaRoot = Join-Path $projectRoot "public\media\works"
$posterRoot = Join-Path $projectRoot "public\images\works"

New-Item -ItemType Directory -Force -Path $mediaRoot | Out-Null
New-Item -ItemType Directory -Force -Path $posterRoot | Out-Null

$sourceFiles = Get-ChildItem -LiteralPath $sourceRoot -Recurse -File -Filter *.mp4 | Sort-Object FullName
if ($sourceFiles.Count -lt 24) {
  throw "Expected at least 24 source videos on Desktop"
}

$items = @(
  @{ Slug = "chosen-one"; Index = 0; Poster = 12 },
  @{ Slug = "goudao-clan"; Index = 1; Poster = 88 },
  @{ Slug = "myth-awakening"; Index = 2; Poster = 50 },
  @{ Slug = "shan-ying"; Index = 3; Poster = 172 },
  @{ Slug = "evil-woman"; Index = 4; Poster = 20 },
  @{ Slug = "soul-locking-bride"; Index = 5; Poster = 90 },
  @{ Slug = "haunted-house"; Index = 6; Poster = 90 },
  @{ Slug = "chuunibyou"; Index = 7; Poster = 95 },
  @{ Slug = "aigc-concept-film"; Index = 8; Poster = 5 },
  @{ Slug = "aigc-experimental-ad"; Index = 9; Poster = 26 },
  @{ Slug = "half-smile-red"; Index = 10; Poster = 18 },
  @{ Slug = "half-smile-mirror"; Index = 11; Poster = 11 },
  @{ Slug = "kevlar"; Index = 12; Poster = 5 },
  @{ Slug = "aigc-reel"; Index = 13; Poster = 8 },
  @{ Slug = "dp054"; Index = 14; Poster = 9 },
  @{ Slug = "gh10"; Index = 15; Poster = 11 },
  @{ Slug = "qm710-qk300"; Index = 16; Poster = 3 },
  @{ Slug = "birdnest"; Index = 17; Poster = 38 },
  @{ Slug = "chitwing"; Index = 18; Poster = 70 },
  @{ Slug = "bye-bb8"; Index = 19; Poster = 260; ClipStart = 210; ClipDuration = 90 },
  @{ Slug = "stranger"; Index = 20; Poster = 300; ClipStart = 255; ClipDuration = 90 },
  @{ Slug = "corridor"; Index = 21; Poster = 420; ClipStart = 375; ClipDuration = 90 },
  @{ Slug = "pingan-cloud"; Index = 22; Poster = 95; ClipStart = 45; ClipDuration = 90 },
  @{ Slug = "life-has-seasons"; Index = 23; Poster = 25 }
)

foreach ($item in $items) {
  $source = $sourceFiles[$item.Index].FullName
  if (-not (Test-Path -LiteralPath $source)) {
    throw "Missing source: $source"
  }

  $poster = Join-Path $posterRoot ($item.Slug + ".jpg")
  $posterTemp = Join-Path $posterRoot ($item.Slug + ".png")
  & $ffmpeg -hide_banner -loglevel error -y -ss $item.Poster -i $source -frames:v 1 -vf "scale=1600:1600:force_original_aspect_ratio=decrease" -c:v png $posterTemp
  if ($LASTEXITCODE -ne 0) { throw "Poster extraction failed: $($item.Slug)" }
  & $python (Join-Path $PSScriptRoot "convert_poster.py") $posterTemp $poster
  if ($LASTEXITCODE -ne 0) { throw "Poster conversion failed: $($item.Slug)" }
  Remove-Item -LiteralPath $posterTemp -Force

  $video = Join-Path $mediaRoot ($item.Slug + ".mp4")
  $inputArgs = @()
  if ($item.ContainsKey("ClipStart")) {
    $inputArgs += @("-ss", $item.ClipStart)
  }
  $inputArgs += @("-i", $source)
  if ($item.ContainsKey("ClipDuration")) {
    $inputArgs += @("-t", $item.ClipDuration)
  }

  $quality = if ($item.Slug -eq "aigc-reel") { 34 } else { 38 }
  $maxRate = if ($item.Slug -eq "aigc-reel") { "1000k" } else { "600k" }
  $buffer = if ($item.Slug -eq "aigc-reel") { "2000k" } else { "1200k" }

  & $ffmpeg -hide_banner -loglevel error -y @inputArgs `
    -map 0:v:0 -map "0:a?" `
    -vf "scale=720:720:force_original_aspect_ratio=decrease,fps=24" `
    -c:v h264_nvenc -preset p6 -tune hq -rc vbr -cq $quality -b:v 0 -maxrate $maxRate -bufsize $buffer `
    -profile:v high -pix_fmt yuv420p -c:a aac -b:a 48k -ac 2 `
    -movflags +faststart $video
  if ($LASTEXITCODE -ne 0) { throw "Video encode failed: $($item.Slug)" }

  Write-Output ("Prepared " + $item.Slug)
}
