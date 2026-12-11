#!/usr/bin/env sh
set -eu
[ -f .env ] || cp .env.example .env
npm install
npx playwright install chromium
printf '%s\n' 'Setup complete. Run: ollama pull llama3; ollama serve; npm run ai:generate; npm test'
