# Rebuilds the site for GitHub Pages and publishes dist/ to the gh-pages branch.
# Usage (PowerShell, from the project root):  ./deploy-gh-pages.ps1
$ErrorActionPreference = 'Stop'
$env:BASE_PATH = '/lbsproincubation/'
npm run build
Copy-Item dist/index.html dist/404.html          # SPA fallback for deep links
New-Item -ItemType File dist/.nojekyll -Force | Out-Null
Remove-Item dist/.htaccess -ErrorAction SilentlyContinue
$remote = git remote get-url origin
Push-Location dist
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(Get-Date -Format s)"
git push -f $remote gh-pages
Remove-Item -Recurse -Force .git
Pop-Location
Remove-Item Env:BASE_PATH
