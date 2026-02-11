# Автоматическая установка Git и отправка проекта на GitHub
# Репозиторий: https://github.com/barotov8988/umarihayom.git

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Отправка проекта на GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectDir

# Проверка Git
$gitCmd = Get-Command git -ErrorAction SilentlyContinue

if (-not $gitCmd) {
    Write-Host "[ИНФОРМАЦИЯ] Git не установлен в системе." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Для продолжения необходимо:" -ForegroundColor Yellow
    Write-Host "1. Установить Git с https://git-scm.com/download/win" -ForegroundColor White
    Write-Host "2. При установке выбрать 'Add Git to PATH'" -ForegroundColor White
    Write-Host "3. Перезапустить PowerShell" -ForegroundColor White
    Write-Host "4. Запустить этот скрипт снова" -ForegroundColor White
    Write-Host ""
    Write-Host "Или используйте GitHub Desktop:" -ForegroundColor Yellow
    Write-Host "https://desktop.github.com/" -ForegroundColor White
    Write-Host ""
    
    # Попытка открыть ссылку на скачивание
    $open = Read-Host "Открыть страницу скачивания Git? (y/n)"
    if ($open -eq "y" -or $open -eq "Y") {
        Start-Process "https://git-scm.com/download/win"
    }
    
    exit 0
}

Write-Host "[OK] Git найден: $($gitCmd.Source)" -ForegroundColor Green
Write-Host ""

# Проверка инициализации
if (-not (Test-Path ".git")) {
    Write-Host "[ШАГ 1/7] Инициализация Git репозитория..." -ForegroundColor Cyan
    git init
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ОШИБКА] Не удалось инициализировать репозиторий" -ForegroundColor Red
        exit 1
    }
    Write-Host "[OK] Репозиторий инициализирован" -ForegroundColor Green
} else {
    Write-Host "[OK] Git репозиторий уже инициализирован" -ForegroundColor Green
}

Write-Host ""

# Проверка remote
$remoteUrl = git remote get-url origin -ErrorAction SilentlyContinue
if ($remoteUrl) {
    Write-Host "[ИНФОРМАЦИЯ] Найден remote: $remoteUrl" -ForegroundColor Yellow
    if ($remoteUrl -ne "https://github.com/barotov8988/umarihayom.git") {
        Write-Host "[ШАГ 2/7] Обновление remote..." -ForegroundColor Cyan
        git remote set-url origin https://github.com/barotov8988/umarihayom.git
        Write-Host "[OK] Remote обновлен" -ForegroundColor Green
    } else {
        Write-Host "[OK] Remote уже настроен правильно" -ForegroundColor Green
    }
} else {
    Write-Host "[ШАГ 2/7] Добавление remote..." -ForegroundColor Cyan
    git remote add origin https://github.com/barotov8988/umarihayom.git
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ОШИБКА] Не удалось добавить remote" -ForegroundColor Red
        exit 1
    }
    Write-Host "[OK] Remote добавлен" -ForegroundColor Green
}

Write-Host ""

# Добавление файлов
Write-Host "[ШАГ 3/7] Добавление файлов..." -ForegroundColor Cyan
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ОШИБКА] Не удалось добавить файлы" -ForegroundColor Red
    exit 1
}

$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "[ИНФОРМАЦИЯ] Нет изменений для коммита" -ForegroundColor Yellow
    $hasChanges = $false
} else {
    Write-Host "[OK] Файлы добавлены" -ForegroundColor Green
    $hasChanges = $true
}

Write-Host ""

# Коммит
if ($hasChanges) {
    Write-Host "[ШАГ 4/7] Создание коммита..." -ForegroundColor Cyan
    git commit -m "Initial commit"
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ПРЕДУПРЕЖДЕНИЕ] Возможно, коммит уже существует или нет изменений" -ForegroundColor Yellow
    } else {
        Write-Host "[OK] Коммит создан" -ForegroundColor Green
    }
} else {
    Write-Host "[ШАГ 4/7] Пропуск коммита (нет изменений)" -ForegroundColor Yellow
}

Write-Host ""

# Ветка main
Write-Host "[ШАГ 5/7] Настройка ветки main..." -ForegroundColor Cyan
git branch -M main 2>$null
Write-Host "[OK] Ветка настроена" -ForegroundColor Green

Write-Host ""

# Push
Write-Host "[ШАГ 6/7] Отправка на GitHub..." -ForegroundColor Cyan
Write-Host "[ВАЖНО] GitHub запросит аутентификацию:" -ForegroundColor Yellow
Write-Host "  Username: barotov8988" -ForegroundColor White
Write-Host "  Password: ВАШ PERSONAL ACCESS TOKEN (не пароль!)" -ForegroundColor White
Write-Host ""
Write-Host "Создать токен: https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "УСПЕХ! Проект отправлен на GitHub!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "Репозиторий: https://github.com/barotov8988/umarihayom" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "[ОШИБКА] Не удалось отправить на GitHub" -ForegroundColor Red
    Write-Host ""
    Write-Host "Возможные причины:" -ForegroundColor Yellow
    Write-Host "1. Проблемы с аутентификацией" -ForegroundColor White
    Write-Host "2. Репозиторий на GitHub не пустой" -ForegroundColor White
    Write-Host ""
    Write-Host "Попробуйте:" -ForegroundColor Yellow
    Write-Host "  git push -u origin main --force" -ForegroundColor White
    Write-Host "(используйте --force только если уверены!)" -ForegroundColor Red
    Write-Host ""
}

Write-Host "Нажмите Enter для выхода..."
Read-Host

