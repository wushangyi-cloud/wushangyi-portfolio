param(
    [Parameter(Mandatory = $true)]
    [string]$ManifestPath
)

Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName WindowsBase

$projectRoot = Split-Path -Parent $PSScriptRoot
$outputRoot = Join-Path $projectRoot 'public\images\posters'
New-Item -ItemType Directory -Path $outputRoot -Force | Out-Null
$items = Get-Content -Raw -Encoding UTF8 -LiteralPath $ManifestPath | ConvertFrom-Json

foreach ($item in $items) {
    $player = [System.Windows.Media.MediaPlayer]::new()
    $player.Volume = 0
    $player.ScrubbingEnabled = $true
    $player.Open([Uri]::new([string]$item.source_path))

    $deadline = [DateTime]::UtcNow.AddSeconds(10)
    while ((
        $player.NaturalVideoWidth -le 0 -or
        $player.NaturalVideoHeight -le 0 -or
        -not $player.NaturalDuration.HasTimeSpan
    ) -and [DateTime]::UtcNow -lt $deadline) {
        [System.Windows.Threading.Dispatcher]::CurrentDispatcher.Invoke(
            [Action]{},
            [System.Windows.Threading.DispatcherPriority]::Background
        )
        Start-Sleep -Milliseconds 100
    }

    if ($player.NaturalVideoWidth -le 0 -or -not $player.NaturalDuration.HasTimeSpan) {
        $player.Close()
        continue
    }

    $duration = $player.NaturalDuration.TimeSpan.TotalSeconds
    $ratio = [double]$item.sample_ratio
    if ($ratio -le 0) {
        $player.Position = [TimeSpan]::Zero
    }
    else {
        $seconds = [Math]::Min([Math]::Max($duration * $ratio, 1), [Math]::Max($duration - 1, 1))
        $player.Position = [TimeSpan]::FromSeconds($seconds)
    }

    $player.Play()
    Start-Sleep -Milliseconds ([int]$item.wait_ms)
    [System.Windows.Threading.Dispatcher]::CurrentDispatcher.Invoke(
        [Action]{},
        [System.Windows.Threading.DispatcherPriority]::Background
    )
    $player.Pause()

    $width = $player.NaturalVideoWidth
    $height = $player.NaturalVideoHeight
    $targetWidth = [Math]::Min(1280, $width)
    $targetHeight = [int]($height * ($targetWidth / [double]$width))
    $visual = [System.Windows.Media.DrawingVisual]::new()
    $context = $visual.RenderOpen()
    $context.DrawVideo($player, [Windows.Rect]::new(0, 0, $targetWidth, $targetHeight))
    $context.Close()
    $bitmap = [System.Windows.Media.Imaging.RenderTargetBitmap]::new(
        $targetWidth,
        $targetHeight,
        96,
        96,
        [System.Windows.Media.PixelFormats]::Pbgra32
    )
    $bitmap.Render($visual)
    $encoder = [System.Windows.Media.Imaging.PngBitmapEncoder]::new()
    $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($bitmap))
    $output = Join-Path $outputRoot (([string]$item.slug) + '.png')
    $stream = [System.IO.File]::Open($output, [System.IO.FileMode]::Create)
    try { $encoder.Save($stream) } finally { $stream.Dispose() }
    $player.Close()
}

Get-ChildItem -LiteralPath $outputRoot -Filter '*.png' | Select-Object Name, Length
