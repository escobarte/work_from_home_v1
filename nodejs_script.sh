#!/bin/bash

# ─────────────────────────────────────────
# Шаг 1 — Проверка / установка Node.js
# ─────────────────────────────────────────
if command -v node &>/dev/null; then
  echo "✅ Node.js уже установлен: $(node -v)"
else
  echo "⏳ Node.js не найден. Устанавливаю через nvm..."
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
  export NVM_DIR="$HOME/.nvm"
  source "$NVM_DIR/nvm.sh"
  nvm install 20
  nvm use 20
  echo "✅ Node.js установлен: $(node -v)"
fi

# ─────────────────────────────────────────
# Шаг 2 — Создание проекта Next.js 14
# ─────────────────────────────────────────
echo ""
echo "⏳ Создаю проект Next.js 14..."

# Убран --no-import-alias, добавлен стандартный алиас для совместимости с shadcn
npx -y create-next-app@14 my-project \
  --typescript \
  --eslint \
  --tailwind \
  --src-dir \
  --app \
  --import-alias "@/*"

echo "✅ Проект создан!"

# Шаг 3 — Переход и настройка зависимостей
# ─────────────────────────────────────────
cd my-project || { echo "❌ Папка my-project не найдена"; exit 1; }

echo "⏳ Устанавливаю framer-motion (база для анимаций)..."
npm install framer-motion

echo "⏳ Инициализирую shadcn/ui (базовый конфиг)..."
npx -y shadcn-ui@latest init -d