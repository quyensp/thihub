$ErrorActionPreference = 'Stop'
$layoutRoot = $PSScriptRoot
$encoding = [Text.UTF8Encoding]::new($false)
foreach ($site in @('NIC','SIHUB','VDC')) {
  $root = Join-Path $layoutRoot $site
  $pages = Get-ChildItem -LiteralPath $root -Recurse -File -Filter *.html | Where-Object { $_.FullName -notmatch '[\\/]\d{4}-[^\\/]*\.html$' -and $_.FullName -notmatch '[\\/]partials[\\/]' }
  foreach ($page in $pages) {
    $isEnglish = $page.FullName.StartsWith((Join-Path $root 'en') + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)
    $language = if ($isEnglish) { 'EN' } else { 'VI' }
    $partialRoot = if ($isEnglish) { Join-Path $root 'en/partials' } else { Join-Path $root 'partials' }
    $header = [IO.File]::ReadAllText((Join-Path $partialRoot 'header.html'))
    $footer = [IO.File]::ReadAllText((Join-Path $partialRoot 'footer.html'))
    $headerBegin = '<!-- THIHUB-SHARED-HEADER-' + $language + '-BEGIN -->'
    $headerEnd = '<!-- THIHUB-SHARED-HEADER-' + $language + '-END -->'
    $footerBegin = '<!-- THIHUB-SHARED-FOOTER-' + $language + '-BEGIN -->'
    $footerEnd = '<!-- THIHUB-SHARED-FOOTER-' + $language + '-END -->'
    $headerBlock = $headerBegin + "`n" + $header + "`n" + $headerEnd
    $footerBlock = $footerBegin + "`n" + $footer + "`n" + $footerEnd
    $headerPattern = '(?is)' + [regex]::Escape($headerBegin) + '.*?' + [regex]::Escape($headerEnd)
    $footerPattern = '(?is)' + [regex]::Escape($footerBegin) + '.*?' + [regex]::Escape($footerEnd)
    $html = [IO.File]::ReadAllText($page.FullName)
    $html = [regex]::Replace($html, '(?i)<!--\s*THIHUB-SHARED-(?:HEADER|FOOTER):\s*-->', '')
    if ([regex]::IsMatch($html, $headerPattern)) {
      $html = [regex]::Replace($html, $headerPattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $headerBlock }, 1)
    } else {
      $html = [regex]::Replace($html, '(?is)<a class="skip"[^>]*>.*?</a>\s*', '', 1)
      $headerClass = if ($isEnglish) { 'h' } else { 'top' }
      $oldHeader = '(?is)<header\s+class="' + [regex]::Escape($headerClass) + '"(?=\s|>).*?</header>'
      if (![regex]::IsMatch($html, $oldHeader)) { throw "Header not found in $($page.FullName)" }
      $html = [regex]::Replace($html, $oldHeader, [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $headerBlock }, 1)
    }
    if ([regex]::IsMatch($html, $footerPattern)) {
      $html = [regex]::Replace($html, $footerPattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $footerBlock }, 1)
    } else {
      $oldFooter = '(?is)<footer\b.*?</footer>'
      if (![regex]::IsMatch($html, $oldFooter)) { throw "Footer not found in $($page.FullName)" }
      $html = [regex]::Replace($html, $oldFooter, [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $footerBlock }, 1)
    }
    if (!$isEnglish -and $page.Name -ne 'index.html' -and $html -notmatch 'id="noi-dung"') {
      $html = [regex]::Replace($html, '(?is)(<main\b[^>]*>)', '$1<span id="noi-dung" tabindex="-1"></span>', 1)
    }
    [IO.File]::WriteAllText($page.FullName, $html, $encoding)
  }
}