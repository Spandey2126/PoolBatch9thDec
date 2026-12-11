import 'dotenv/config';
import { OllamaClient } from './ollama-client';

async function main(): Promise<void> {
  const client = new OllamaClient();
  const available = await client.isAvailable();
  if (!available) {
    console.error('Ollama is not reachable. Start it and verify OLLAMA_BASE_URL in .env.');
    process.exitCode = 1;
    return;
  }
  console.log(`Ollama is reachable. Configured model: ${process.env.OLLAMA_MODEL || 'llama3'}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
