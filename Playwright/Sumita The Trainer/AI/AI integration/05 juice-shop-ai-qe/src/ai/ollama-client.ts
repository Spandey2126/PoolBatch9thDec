export interface OllamaGenerateResponse {
  response: string;
  done: boolean;
}

export async function generateWithOllama(prompt: string): Promise<string> {
  const baseUrl = process.env.OLLAMA_URL ?? 'http://127.0.0.1:11434';
  const model = process.env.OLLAMA_MODEL ?? 'llama3';
  const response = await fetch(`${baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, prompt, stream: false, options: { temperature: 0.2 } })
  });
  if (!response.ok) {
    throw new Error(`Ollama request failed: ${response.status} ${await response.text()}`);
  }
  const payload = (await response.json()) as OllamaGenerateResponse;
  return payload.response.trim();
}
