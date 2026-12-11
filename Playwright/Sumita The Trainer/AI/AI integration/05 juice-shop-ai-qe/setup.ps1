$ErrorActionPreference = 'Stop'
Copy-Item .env.example .env -ErrorAction SilentlyContinue
npm install
npx playwright install chromium
Write-Host 'Setup complete. Run: ollama pull llama3; ollama serve; npm run ai:generate; npm test'
