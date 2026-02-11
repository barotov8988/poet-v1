# Инструкция по отправке проекта на GitHub

## Репозиторий: https://github.com/barotov8988/umarihayom.git

## Вариант 1: Использование PowerShell скрипта (Рекомендуется)

1. Убедитесь, что Git установлен на вашем компьютере
   - Если Git не установлен, скачайте с https://git-scm.com/download/win
   - Установите Git (при установке выберите опцию "Add Git to PATH")

2. Откройте PowerShell в директории проекта

3. Запустите скрипт:
   ```powershell
   .\push-to-github.ps1
   ```

## Вариант 2: Ручная отправка через командную строку

Если скрипт не работает, выполните команды вручную:

### Шаг 1: Установите Git (если не установлен)
Скачайте и установите Git с https://git-scm.com/download/win

### Шаг 2: Откройте PowerShell или Git Bash в директории проекта
```powershell
cd "C:\Users\Azimjon\Downloads\Poeti-main\Poeti-main"
```

### Шаг 3: Инициализируйте Git репозиторий (если еще не инициализирован)
```bash
git init
```

### Шаг 4: Добавьте remote репозиторий
```bash
git remote add origin https://github.com/barotov8988/umarihayom.git
```

Если remote уже существует и нужно его обновить:
```bash
git remote set-url origin https://github.com/barotov8988/umarihayom.git
```

### Шаг 5: Добавьте все файлы
```bash
git add .
```

### Шаг 6: Создайте коммит
```bash
git commit -m "Initial commit"
```

### Шаг 7: Отправьте на GitHub
```bash
git branch -M main
git push -u origin main
```

Если репозиторий на GitHub не пустой и нужно перезаписать:
```bash
git push -u origin main --force
```
⚠️ **Внимание:** Используйте `--force` только если уверены, что хотите перезаписать удаленный репозиторий!

## Вариант 3: Использование GitHub Desktop

1. Установите GitHub Desktop: https://desktop.github.com/
2. Откройте GitHub Desktop
3. File → Add Local Repository
4. Выберите папку проекта: `C:\Users\Azimjon\Downloads\Poeti-main\Poeti-main`
5. Нажмите "Publish repository"
6. Введите название: `umarihayom`
7. Выберите аккаунт `barotov8988`
8. Нажмите "Publish repository"

## Решение проблем

### Ошибка: "git is not recognized"
- Установите Git с https://git-scm.com/download/win
- При установке выберите "Add Git to PATH"
- Перезапустите PowerShell/Terminal

### Ошибка: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/barotov8988/umarihayom.git
```

### Ошибка: "failed to push some refs"
Если репозиторий на GitHub не пустой:
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

Или если хотите перезаписать:
```bash
git push -u origin main --force
```

### Ошибка аутентификации
GitHub больше не поддерживает пароли. Используйте:
1. Personal Access Token (PAT)
2. SSH ключи
3. GitHub Desktop

Для создания PAT:
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Выберите права: `repo`
4. Используйте токен вместо пароля при push

