# 📤 Отправка проекта на GitHub

## ✅ Что уже готово:

Созданы файлы для автоматической отправки проекта:
- ✅ `push-to-github.ps1` - PowerShell скрипт
- ✅ `push-to-github.bat` - Batch скрипт  
- ✅ `БЫСТРЫЙ_СТАРТ.md` - Краткая инструкция
- ✅ `GITHUB_PUSH_INSTRUCTIONS.md` - Подробная инструкция

## 🎯 Целевой репозиторий:
**https://github.com/barotov8988/umarihayom.git**

## ⚡ Что нужно сделать СЕЙЧАС:

### Вариант 1: Установить Git и запустить скрипт (5 минут)

1. **Скачайте Git:** https://git-scm.com/download/win
2. **Установите Git** (оставьте настройки по умолчанию, особенно "Add Git to PATH")
3. **Перезапустите PowerShell**
4. **Перейдите в папку проекта:**
   ```powershell
   cd "C:\Users\Azimjon\Downloads\Poeti-main\Poeti-main"
   ```
5. **Запустите скрипт:**
   ```powershell
   .\push-to-github.ps1
   ```

### Вариант 2: Использовать GitHub Desktop (проще, без командной строки)

1. **Скачайте GitHub Desktop:** https://desktop.github.com/
2. **Установите и войдите** в аккаунт barotov8988
3. **File → Add Local Repository**
4. **Выберите папку:** `C:\Users\Azimjon\Downloads\Poeti-main\Poeti-main`
5. **Нажмите "Publish repository"**
6. **Название:** `umarihayom`
7. **Готово!** ✅

## 🔐 Важно: Аутентификация

При первом push GitHub запросит аутентификацию:
- ❌ **НЕ используйте пароль** (GitHub больше не поддерживает пароли)
- ✅ **Используйте Personal Access Token**

### Создание токена:
1. Перейдите: https://github.com/settings/tokens
2. "Generate new token (classic)"
3. Выберите права: ✅ **repo**
4. Скопируйте токен (показывается только один раз!)
5. При push используйте токен как пароль

## 📁 Структура проекта

Проект находится в: `C:\Users\Azimjon\Downloads\Poeti-main\Poeti-main`

Все файлы готовы к отправке, скрипты настроены на правильный remote репозиторий.

---

**Готово к отправке!** Просто установите Git или GitHub Desktop и следуйте инструкциям выше.




