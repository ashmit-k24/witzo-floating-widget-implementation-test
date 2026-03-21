Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::new("C:\Users\shash\.gemini\antigravity\brain\546fd6bd-ea66-430e-82d9-7668a5f0e211\media__1774001282930.png")
$c1 = $img.GetPixel(10, 10)
$c2 = $img.GetPixel($img.Width - 10, $img.Height - 10)
$c3 = $img.GetPixel($img.Width - 10, 10)
Write-Output "Top-Left: R=$($c1.R) G=$($c1.G) B=$($c1.B)"
Write-Output "Bottom-Right: R=$($c2.R) G=$($c2.G) B=$($c2.B)"
Write-Output "Top-Right: R=$($c3.R) G=$($c3.G) B=$($c3.B)"
