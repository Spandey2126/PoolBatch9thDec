# OWASP Juice Shop AI-Integrated QE Project

A beginner-friendly Playwright + TypeScript project for:

- Performance baseline automation
- REST API contract validation with Zod
- Passive, non-destructive security checks
- Local Ollama + Llama 3 generation of additional reviewable test ideas

## Safety boundary

Run only against the official OWASP Juice Shop demo or a locally hosted Juice Shop instance you are authorized to test. The framework blocks unknown hosts. It does not perform brute force, denial-of-service, destructive actions, credential attacks, or exploit execution.

## Quick start

```bash
cp .env.example .env
npm install
npx playwright install chromium
ollama pull llama3
ollama serve
npm run ai:generate
npm test
npm run report
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

See `docs/Execution-Guide.md` and `docs/OWASP-Juice-Shop-AI-QE-Execution-Guide.docx` for full instructions.
