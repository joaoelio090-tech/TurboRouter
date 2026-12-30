# TurboRouter: instalador para Windows (PowerShell)
# Uso: irm https://raw.githubusercontent.com/joaoelio090-tech/TurboRouter/main/install.ps1 | iex
$ErrorActionPreference = 'Stop'
$repoZip = 'https://github.com/joaoelio090-tech/TurboRouter/archive/refs/heads/main.zip'
$dir     = Join-Path $env:USERPROFILE 'TurboRouter'
$zip     = Join-Path $env:TEMP 'turborouter.zip'
$extract = Join-Path $env:TEMP 'turborouter-extract'

Write-Host ''
Write-Host 'TurboRouter - instalação' -ForegroundColor Yellow

# 1) Node.js 18+
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host 'Node.js não encontrado. Instalando (LTS)...'
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    winget install -e --id OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
    $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
  }
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host 'Não foi possível instalar o Node.js automaticamente.' -ForegroundColor Red
    Write-Host 'Instale a versão LTS em https://nodejs.org, feche este terminal e rode o comando de novo.'
    exit 1
  }
}
$nodeMajor = [int]((node -p "process.versions.node").Split('.')[0])
if ($nodeMajor -lt 18) { Write-Host "Node.js $nodeMajor encontrado. É necessário 18 ou superior." -ForegroundColor Red; exit 1 }
Write-Host "Node.js $(node -v) OK"

# 2) Baixa o projeto
Write-Host 'Baixando TurboRouter...'
Invoke-WebRequest -Uri $repoZip -OutFile $zip
if (Test-Path $extract) { Remove-Item $extract -Recurse -Force }
Expand-Archive -Path $zip -DestinationPath $extract -Force
$src = Join-Path $extract 'TurboRouter-main'

# 3) Instala preservando os dados (data/) de uma instalação anterior
$backup = Join-Path $env:TEMP 'turborouter-data'
if (Test-Path (Join-Path $dir 'data')) {
  if (Test-Path $backup) { Remove-Item $backup -Recurse -Force }
  Copy-Item (Join-Path $dir 'data') $backup -Recurse
}
if (Test-Path $dir) { Remove-Item $dir -Recurse -Force }
Move-Item $src $dir
if (Test-Path $backup) { Copy-Item $backup (Join-Path $dir 'data') -Recurse -Force; Remove-Item $backup -Recurse -Force }
Remove-Item $zip, $extract -Recurse -Force -ErrorAction SilentlyContinue

# 4) Inicia o servidor e abre o painel
Start-Process -FilePath 'node' -ArgumentList 'server.js' -WorkingDirectory $dir -WindowStyle Minimized
Start-Sleep -Seconds 2
Start-Process 'http://localhost:2942'

Write-Host ''
Write-Host 'Pronto. Painel: http://localhost:2942' -ForegroundColor Green
Write-Host 'Senha padrão: 12345678 (troque em Configurações).'
Write-Host "Pasta: $dir"
Write-Host 'Para iniciar depois: cd para a pasta e rode  npm start'
