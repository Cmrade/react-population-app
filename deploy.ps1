# deploy.ps1
Write-Host "🚀 Начинаем деплой приложения..." -ForegroundColor Cyan

# 1. Проверяем папку build
if (Test-Path "build") {
    Write-Host "✅ Папка build существует" -ForegroundColor Green
} else {
    Write-Host "⚠️ Папки build нет, создаем..." -ForegroundColor Yellow
    npm run build
}

# 2. Проверяем package.json
$packageJson = Get-Content "package.json" | ConvertFrom-Json
if ($packageJson.scripts.deploy -match "-d build") {
    Write-Host "✅ Скрипт deploy настроен правильно" -ForegroundColor Green
} else {
    Write-Host "❌ Неправильный скрипт deploy в package.json" -ForegroundColor Red
    Write-Host "   Исправьте на: 'gh-pages -d build'" -ForegroundColor Yellow
    pause
    exit
}

# 3. Проверяем git
$gitStatus = git status 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Git репозиторий инициализирован" -ForegroundColor Green
} else {
    Write-Host "⚠️ Инициализируем Git репозиторий..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "Initial commit for deployment"
}

# 4. Проверяем remote
$remotes = git remote -v
if ($remotes) {
    Write-Host "✅ Remote настроен: $remotes" -ForegroundColor Green
} else {
    Write-Host "❌ Remote не настроен" -ForegroundColor Red
    $repoUrl = Read-Host "Введите URL вашего GitHub репозитория (например: https://github.com/username/repo.git)"
    git remote add origin $repoUrl
}

# 5. Выполняем деплой
Write-Host "🚀 Выполняем деплой..." -ForegroundColor Cyan
npm run deploy

# 6. Проверяем результат
if ($LASTEXITCODE -eq 0) {
    Write-Host "🎉 Деплой успешно завершен!" -ForegroundColor Green
    if ($packageJson.homepage) {
        Write-Host "📱 Ваше приложение доступно по адресу:" -ForegroundColor Cyan
        Write-Host "   $($packageJson.homepage)" -ForegroundColor Yellow
    }
} else {
    Write-Host "❌ Ошибка при деплое" -ForegroundColor Red
    Write-Host "Попробуйте выполнить вручную:" -ForegroundColor Yellow
    Write-Host "npx gh-pages -d build -r https://github.com/ВАШ_USERNAME/ВАШ_REPO.git" -ForegroundColor White
}