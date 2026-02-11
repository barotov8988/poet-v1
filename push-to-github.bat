@echo off
chcp 65001 >nul
echo ========================================
echo Отправка проекта на GitHub
echo Репозиторий: https://github.com/barotov8988/umarihayom.git
echo ========================================
echo.

REM Проверка наличия Git
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [ОШИБКА] Git не установлен или не найден в PATH!
    echo.
    echo Пожалуйста, установите Git:
    echo 1. Скачайте Git с https://git-scm.com/download/win
    echo 2. Установите Git
    echo 3. Перезапустите командную строку и запустите этот скрипт снова
    pause
    exit /b 1
)

echo [OK] Git найден
echo.

REM Переход в директорию скрипта
cd /d "%~dp0"

echo Текущая директория: %CD%
echo.

REM Проверка, является ли директория git репозиторием
if not exist ".git" (
    echo Инициализация Git репозитория...
    git init
    if %errorlevel% neq 0 (
        echo [ОШИБКА] Ошибка при инициализации репозитория!
        pause
        exit /b 1
    )
)

REM Проверка существующих remote
git remote get-url origin >nul 2>&1
if %errorlevel% equ 0 (
    echo Найден существующий remote origin
    git remote set-url origin https://github.com/barotov8988/umarihayom.git
    echo Remote обновлен!
) else (
    echo Добавление remote origin...
    git remote add origin https://github.com/barotov8988/umarihayom.git
    if %errorlevel% neq 0 (
        echo [ОШИБКА] Ошибка при добавлении remote!
        pause
        exit /b 1
    )
    echo Remote добавлен!
)

echo.
echo Добавление файлов...
git add .
if %errorlevel% neq 0 (
    echo [ОШИБКА] Ошибка при добавлении файлов!
    pause
    exit /b 1
)

echo Создание коммита...
git commit -m "Initial commit"
if %errorlevel% neq 0 (
    echo [ПРЕДУПРЕЖДЕНИЕ] Возможно, нет изменений для коммита или коммит уже существует
)

echo.
echo Установка ветки main...
git branch -M main

echo.
echo Отправка на GitHub...
echo Внимание: Если это первый push, может потребоваться аутентификация
echo.
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo [ОШИБКА] Не удалось отправить на GitHub
    echo.
    echo Возможные решения:
    echo 1. Проверьте подключение к интернету
    echo 2. Убедитесь, что у вас есть права на запись в репозиторий
    echo 3. Если репозиторий не пустой, попробуйте:
    echo    git push -u origin main --force
    echo    (используйте --force только если уверены!)
    echo.
    echo Для аутентификации используйте Personal Access Token вместо пароля
    echo Инструкции: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token
) else (
    echo.
    echo ========================================
    echo Проект успешно отправлен на GitHub!
    echo Репозиторий: https://github.com/barotov8988/umarihayom
    echo ========================================
)

echo.
pause

