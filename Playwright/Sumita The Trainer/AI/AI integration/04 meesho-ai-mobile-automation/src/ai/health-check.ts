import { env } from '../utils/env';

async function main(): Promise<void> {
  const response = await fetch(`${env.ollamaBaseUrl}/api/tags`);
  if (!response.ok) throw new Error(`Ollama is unavailable: HTTP ${response.status}`);
  const data = (await response.json()) as { models?: Array<{ name: string }> };
  const models = data.models?.map(model => model.name) ?? [];
  console.log(`Ollama reachable at ${env.ollamaBaseUrl}`);
  console.log(`Installed models: ${models.join(', ') || '(none)'}`);
  if (!models.some(name => name.startsWith(env.ollamaModel))) {
    console.warn(`Model '${env.ollamaModel}' was not found. Run: ollama pull ${env.ollamaModel}`);
    process.exitCode = 2;
  }
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
