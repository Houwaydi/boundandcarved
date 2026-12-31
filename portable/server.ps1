param([switch]$NoBrowser)
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$data = Join-Path $PSScriptRoot 'data'
$file = Join-Path $data 'data.json'
$base = 'http://localhost:8377'
$types = @{'.html'='text/html; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.css'='text/css; charset=utf-8';'.json'='application/json';'.png'='image/png';'.svg'='image/svg+xml';'.pdf'='application/pdf';'.woff2'='font/woff2';'.wasm'='application/wasm';'.mjs'='text/javascript'}
$l = New-Object Net.HttpListener
$l.Prefixes.Add("$base/")
try { $l.Start() } catch { Write-Host 'Already running, or port 8377 is busy.'; if (-not $NoBrowser) { Start-Process "$base/v4/index.html" }; return }
Write-Host "BoundAndCarved is running. Keep this window open. $base/v4/index.html"
if (-not $NoBrowser) { Start-Process "$base/v4/index.html" }
while ($l.IsListening) {
  $c = $l.GetContext(); $q = $c.Request; $r = $c.Response
  try {
    $r.Headers.Add('Cache-Control','no-store')
    $path = [Uri]::UnescapeDataString($q.Url.AbsolutePath)
    $out = $null
    if ($path -eq '/__data') {
      if ($q.HttpMethod -eq 'POST') {
        if ($q.Headers['Origin'] -ne $base) { $r.StatusCode = 403 } else {
          [void][IO.Directory]::CreateDirectory($data)
          $fs = [IO.File]::Create("$file.tmp"); $q.InputStream.CopyTo($fs); $fs.Close()
          Move-Item -LiteralPath "$file.tmp" -Destination $file -Force
        }
        $out = [byte[]]@()
      } elseif (Test-Path -LiteralPath $file) { $r.ContentType = 'application/json'; $out = [IO.File]::ReadAllBytes($file) }
      else { $r.ContentType = 'application/json'; $out = [Text.Encoding]::ASCII.GetBytes('{}') }
    } else {
      if ($path.EndsWith('/')) { $path += 'index.html' }
      $f = [IO.Path]::GetFullPath((Join-Path $root $path.TrimStart('/')))
      if ($f.StartsWith($root) -and -not $f.StartsWith($PSScriptRoot) -and -not $path.EndsWith('/sw.js') -and (Test-Path -LiteralPath $f -PathType Leaf)) {
        $t = $types[[IO.Path]::GetExtension($f).ToLower()]; if ($t) { $r.ContentType = $t }
        $out = [IO.File]::ReadAllBytes($f)
      } else { $r.StatusCode = 404; $out = [byte[]]@() }
    }
    if ($out -eq $null) { $out = [byte[]]@() }
    $r.ContentLength64 = $out.Length
    $r.OutputStream.Write($out,0,$out.Length)
  } catch { Write-Host $_ } finally { try { $r.Close() } catch {} }
}
