import { env } from '../config/env';
import { isOllamaAvailable } from './ollama-client';

async function main(): Promise<void> {
  const available = await isOllamaAvailable();
  if (!available) {
    console.error(`Ollama is not reachable at ${env.OLLAMA_URL}. Start Ollama and run: ollama pull ${env.OLLAMA_MODEL}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Ollama is reachable at ${env.OLLAMA_URL}. Configured model: ${env.OLLAMA_MODEL}`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
