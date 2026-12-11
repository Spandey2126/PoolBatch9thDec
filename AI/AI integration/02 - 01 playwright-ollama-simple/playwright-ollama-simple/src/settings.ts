import 'dotenv/config';

const timeout = Number(process.env.OLLAMA_TIMEOUT_MS ?? '180000');
if (!Number.isSafeInteger(timeout) || timeout < 1000) {
  throw new Error('OLLAMA_TIMEOUT_MS must be an integer of at least 1000 milliseconds.');
}
export const settings = {
  ollamaBaseUrl: process.env.OLLAMA_BASE_URL ?? 'http://127.0.0.1:11434',
  model: process.env.OLLAMA_MODEL ?? 'llama3:latest',
  ollamaTimeoutMs: timeout,
  targetUrl: process.env.TARGET_URL ?? 'https://www.globalsqa.com/demo-site/',
};
