@echo off
echo ⚡ БЫСТРЫЙ ДЕПЛОЙ НА GH PAGES ⚡
echo.

echo 1. Проверяем Git...
git status >nul 2>&1
if errorlevel 1 (
    echo ❌ Git не инициализирован. Инициализируем...
    git init
    git add .
    git commit -m "Initial deploy"
)

echo.
echo 2. Проверяем remote...
git remote -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Remote не настроен. Введите ваше имя на GitHub:
    set /p GITHUB_USER=Имя пользователя GitHub: 
    git remote add origin https://github.com/%GITHUB_USER%/react-population-app.git
)

echo.
echo 3. Собираем проект...
call npm run build

echo.
echo 4. Деплоим на GitHub Pages...
call npx gh-pages -d build --repo=https://github.com/%GITHUB_USER%/react-population-app.git

echo.
echo ✅ ГОТОВО! Откройте на телефоне:
echo 📱 https://%GITHUB_USER%.github.io/react-population-app
echo.
echo 📌 Как установить PWA:
echo Android: меню → "Добавить на главный экран"
echo iOS: "Поделиться" → "На экран «Домой»"
pause