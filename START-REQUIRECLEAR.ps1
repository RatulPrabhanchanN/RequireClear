$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
Write-Host "Starting RequireClear..." -ForegroundColor Cyan
if (!(Test-Path "$root\node_modules")) { npm install }
Start-Process powershell -ArgumentList '-NoExit','-Command',"Set-Location '$root\backend'; if (!(Test-Path '.venv')) { python -m venv .venv }; .\.venv\Scripts\Activate.ps1; pip install -r requirements.txt; uvicorn app.main:app --reload"
npm run dev
