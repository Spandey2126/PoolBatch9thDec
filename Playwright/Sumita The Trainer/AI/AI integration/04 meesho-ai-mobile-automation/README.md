# Meesho AI-Integrated Mobile Automation

A safe, beginner-friendly Playwright + TypeScript starter for **Meesho mobile web** with local **Ollama + Llama 3** integration.

> Important: Playwright automates browsers, not the native Meesho Android/iOS application. This project uses a Pixel 7/iPhone browser profile against the public mobile website. Native-app automation requires Appium, Maestro, or another mobile-native tool.

## Included

- Playwright TypeScript mobile-browser projects
- Page Object Model
- Functional and non-functional examples
- Local Ollama client
- Llama 3 prompt for safe test-case generation
- HTML, JUnit, trace, screenshot, and video reporting
- Guardrails against OTP, checkout, order, and payment actions
- Detailed Word execution guide in `docs/`

## Quick start

```bash
cp .env.example .env
npm install
npx playwright install chromium
ollama serve
ollama pull llama3
npm run ai:health
npm run ai:generate
npm run test:mobile
npm run report
```

On Windows PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env
```

## Useful commands

```bash
npm run typecheck
npm run test:functional
npm run test:nonfunctional
npm run test:headed
npm run test:debug
npm run test:ui
```

## Maintenance note

Public websites change frequently. If a selector fails, inspect the current page with `npm run test:debug`, then update only the relevant Page Object. Do not weaken assertions globally.
