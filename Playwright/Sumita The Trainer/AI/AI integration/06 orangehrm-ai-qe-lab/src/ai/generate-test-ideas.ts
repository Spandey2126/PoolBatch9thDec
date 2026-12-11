import { mkdir, writeFile } from 'node:fs/promises';
import { env } from '../config/env';
import { generateWithOllama, isOllamaAvailable } from './ollama-client';

const fallback = {
  generatedBy: 'built-in fallback',
  model: env.OLLAMA_MODEL,
  scenarios: [
    { area: 'performance', title: 'Track p95 login-page load time', priority: 'high', rationale: 'Detects user-visible latency regressions.' },
    { area: 'contract', title: 'Validate login HTML and content type', priority: 'high', rationale: 'Detects routing or rendering contract changes.' },
    { area: 'security', title: 'Audit security response headers', priority: 'high', rationale: 'Identifies missing browser hardening controls.' }
  ]
};

const prompt = `You are a senior Quality Engineer. Generate exactly 9 safe, non-destructive test ideas for the OrangeHRM public demo login page at ${env.BASE_URL}${env.LOGIN_PATH}. Cover performance, HTTP/HTML contract, and passive security testing equally. Do not include brute force, denial of service, exploitation, credential attacks, or data modification. Return strict JSON only with this shape: {"generatedBy":"ollama","model":"${env.OLLAMA_MODEL}","scenarios":[{"area":"performance|contract|security","title":"...","priority":"high|medium|low","rationale":"..."}]}.`;

async function main(): Promise<void> {
  await mkdir('generated', { recursive: true });

  if (!(await isOllamaAvailable())) {
    if (env.AI_REQUIRED === 'true') throw new Error(`AI_REQUIRED=true but Ollama is unavailable at ${env.OLLAMA_URL}.`);
    await writeFile('generated/ai-test-ideas.json', JSON.stringify(fallback, null, 2));
    console.warn('Ollama unavailable; wrote deterministic fallback scenarios.');
    return;
  }

  try {
    const raw = await generateWithOllama(prompt);
    const parsed = JSON.parse(raw);
    await writeFile('generated/ai-test-ideas.json', JSON.stringify(parsed, null, 2));
    console.log('Generated generated/ai-test-ideas.json using local Ollama.');
  } catch (error) {
    if (env.AI_REQUIRED === 'true') throw error;
    await writeFile('generated/ai-test-ideas.json', JSON.stringify(fallback, null, 2));
    console.warn(`AI generation failed; fallback written. Reason: ${String(error)}`);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
