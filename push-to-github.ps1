# Скрипт для отправки проекта на GitHub
# https://github.com/barotov8988/umarihayom.git

Write-Host "Проверка установки Git..." -ForegroundColor Cyan

# Проверка наличия Git
$gitPath = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitPath) {
    Write-Host "ОШИБКА: Git не установлен или не найден в PATH!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Пожалуйста, установите Git:" -ForegroundColor Yellow
    Write-Host "1. Скачайте Git с https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "2. Установите Git" -ForegroundColor Yellow
    Write-Host "3. Перезапустите PowerShell и запустите этот скрипт снова" -ForegroundColor Yellow
    exit 1
}

Write-Host "Git найден: $($gitPath.Source)" -ForegroundColor Green
Write-Host ""

# Переход в директорию проекта
$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectDir

Write-Host "Текущая директория: $projectDir" -ForegroundColor Cyan
Write-Host ""

# Проверка, является ли директория git репозиторием
if (-not (Test-Path ".git")) {
    Write-Host "Инициализация Git репозитория..." -ForegroundColor Cyan
    git init
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Ошибка при инициализации репозитория!" -ForegroundColor Red
        exit 1
    }
}

# Проверка существующих remote
$remoteExists = git remote get-url origin -ErrorAction SilentlyContinue
if ($remoteExists) {
    Write-Host "Найден существующий remote origin: $remoteExists" -ForegroundColor Yellow
    $update = Read-Host "Обновить remote на https://github.com/barotov8988/umarihayom.git? (y/n)"
    if ($update -eq "y" -or $update -eq "Y") {
        git remote set-url origin https://github.com/barotov8988/umarihayom.git
        Write-Host "Remote обновлен!" -ForegroundColor Green
    }
} else {
    Write-Host "Добавление remote origin..." -ForegroundColor Cyan
    git remote add origin https://github.com/barotov8988/umarihayom.git
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Ошибка при добавлении remote!" -ForegroundColor Red
        exit 1
    }
    Write-Host "Remote добавлен!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Добавление файлов..." -ForegroundColor Cyan
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "Ошибка при добавлении файлов!" -ForegroundColor Red
    exit 1
}

# Проверка, есть ли изменения для коммита
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "Нет изменений для коммита." -ForegroundColor Yellow
} else {
    Write-Host "Создание коммита..." -ForegroundColor Cyan
    git commit -m "Initial commit"
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Ошибка при создании коммита!" -ForegroundColor Red
        exit 1
    }
    Write-Host "Коммит создан!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Отправка на GitHub..." -ForegroundColor Cyan
Write-Host "Внимание: Если это первый push, используйте: git push -u origin main" -ForegroundColor Yellow
Write-Host ""

# Попытка определить текущую ветку
$currentBranch = git branch --show-current
if ([string]::IsNullOrWhiteSpace($currentBranch)) {
    $currentBranch = "main"
    git branch -M main
}

Write-Host "Текущая ветка: $currentBranch" -ForegroundColor Cyan
Write-Host ""

# Попытка push
git push -u origin $currentBranch
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Если возникла ошибка, попробуйте:" -ForegroundColor Yellow
    Write-Host "  git push -u origin $currentBranch --force" -ForegroundColor Yellow
    Write-Host "(используйте --force только если уверены!)" -ForegroundColor Red
} else {
    Write-Host ""
    Write-Host "Проект успешно отправлен на GitHub!" -ForegroundColor Green
    Write-Host "Репозиторий: https://github.com/barotov8988/umarihayom" -ForegroundColor Cyan
}

