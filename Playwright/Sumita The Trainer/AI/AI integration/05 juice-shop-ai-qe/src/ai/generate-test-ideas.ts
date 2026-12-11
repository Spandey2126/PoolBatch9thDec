import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { generateWithOllama } from './ollama-client';

const prompt = `You are a senior QA engineer. Create additional NON-DESTRUCTIVE test ideas for the official OWASP Juice Shop demo.
Scope: performance baselines, REST API contract validation, and passive security checks.
Do not suggest brute force, denial of service, destructive payloads, data deletion, credential attacks, or exploit instructions.
Return valid JSON only with this shape:
{"generatedAt":"ISO date","ideas":[{"id":"AI-001","area":"performance|contract|security","title":"...","steps":["..."],"expected":"...","risk":"low"}]}
Limit to 12 ideas.`;

async function main(): Promise<void> {
  try {
    const raw = await generateWithOllama(prompt);
    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned) as unknown;
    const output = path.resolve('reports/ai-generated/test-ideas.json');
    await fs.mkdir(path.dirname(output), { recursive: true });
    await fs.writeFile(output, JSON.stringify(parsed, null, 2), 'utf8');
    console.log(`AI test ideas saved to ${output}`);
  } catch (error) {
    console.error('AI generation failed. Confirm Ollama is running and llama3 is installed.');
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}

void main();
