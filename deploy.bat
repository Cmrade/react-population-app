@echo off
echo Начинаем деплой проекта...

echo Шаг 1: Проверка Git...
git status
if errorlevel 1 (
    echo Git репозиторий не инициализирован. Инициализируем...
    git init
    git add .
    git commit -m "Initial commit"
)

echo Шаг 2: Проверка удаленного репозитория...
git remote -v
if errorlevel 1 (
    echo Добавляем удаленный репозиторий...
    git remote add origin https://github.com/YourGitHubUsername/react-population-app.git
)

echo Шаг 3: Установка зависимостей...
npm install

echo Шаг 4: Сборка проекта...
npm run build

echo Шаг 5: Деплой на GitHub Pages...
npm run deploy

echo Готово! Приложение доступно по адресу:
echo https://YourGitHubUsername.github.io/react-population-app
pause