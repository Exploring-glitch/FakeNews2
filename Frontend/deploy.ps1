# Build the frontend and publish it to the gh-pages branch (GitHub Pages).
# Run this script from the Frontend folder.
$ErrorActionPreference = "Stop"

$name = git config user.name
$email = git config user.email

npm run build

$tmp = Join-Path $env:TEMP "knowit-gh-pages"
if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
New-Item -ItemType Directory -Path $tmp | Out-Null
Copy-Item -Path "dist\*" -Destination $tmp -Recurse -Force
New-Item -ItemType File -Path (Join-Path $tmp ".nojekyll") -Force | Out-Null

Push-Location $tmp
try {
  git init -b gh-pages | Out-Null
  if ($name) { git config user.name $name }
  if ($email) { git config user.email $email }
  git add -A
  git commit -m "deploy: publish site" | Out-Null
  git remote add origin https://github.com/Exploring-glitch/KnowIT.git
  git push -f origin gh-pages
} finally {
  Pop-Location
}

Write-Host "Deployed to https://exploring-glitch.github.io/KnowIT/"
