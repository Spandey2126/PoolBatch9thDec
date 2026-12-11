import { env } from '../utils/env';

export type OllamaGenerateResponse = {
  model: string;
  response: string;
  done: boolean;
};

export async function generateWithOllama(prompt: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.aiRequestTimeoutMs);

  try {
    const response = await fetch(`${env.ollamaBaseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: env.ollamaModel,
        prompt,
        stream: false,
        options: { temperature: 0.2, seed: 42 }
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Ollama request failed: ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as OllamaGenerateResponse;
    if (!data.response?.trim()) {
      throw new Error('Ollama returned an empty response.');
    }
    return data.response.trim();
  } finally {
    clearTimeout(timer);
  }
}
