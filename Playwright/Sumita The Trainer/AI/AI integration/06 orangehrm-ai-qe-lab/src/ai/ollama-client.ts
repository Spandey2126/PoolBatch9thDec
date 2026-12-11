import { env } from '../config/env';

export interface OllamaGenerateResponse {
  model: string;
  response: string;
  done: boolean;
}

export async function isOllamaAvailable(): Promise<boolean> {
  try {
    const response = await fetch(`${env.OLLAMA_URL}/api/tags`, { signal: AbortSignal.timeout(3000) });
    return response.ok;
  } catch {
    return false;
  }
}

export async function generateWithOllama(prompt: string): Promise<string> {
  const response = await fetch(`${env.OLLAMA_URL}/api/generate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ model: env.OLLAMA_MODEL, prompt, stream: false, format: 'json' }),
    signal: AbortSignal.timeout(120_000)
  });

  if (!response.ok) {
    throw new Error(`Ollama request failed: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as OllamaGenerateResponse;
  return data.response;
}
