<#
.SYNOPSIS
    One-command Windows launcher for Student Portfolio.
.DESCRIPTION
    Checks Node.js, ensures .env exists (copied from .env.example if missing),
    installs dependencies if node_modules is missing, and starts Vite dev server.
#>

$ErrorActionPreference = "Stop"

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  Student Portfolio - Dev Launcher" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

if (-not (Get-Command "npm" -ErrorAction SilentlyContinue)) {
    Write-Error "Node.js / npm is not installed or not in PATH. Install Node.js 18+ first."
    exit 1
}

if (-not (Test-Path ".env") -and (Test-Path ".env.example")) {
    Copy-Item ".env.example" ".env"
    Write-Host "[+] Created .env from .env.example" -ForegroundColor Green
}

if (-not (Test-Path "node_modules")) {
    Write-Host "[*] Installing npm dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "[*] Starting Vite dev server at http://localhost:5173 ..." -ForegroundColor Green
npm run dev
