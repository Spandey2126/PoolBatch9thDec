import 'dotenv/config';

function requiredOrDefault(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value || fallback;
}

export const env = {
  baseUrl: requiredOrDefault('BASE_URL', 'https://www.meesho.com'),
  ollamaBaseUrl: requiredOrDefault('OLLAMA_BASE_URL', 'http://127.0.0.1:11434'),
  ollamaModel: requiredOrDefault('OLLAMA_MODEL', 'llama3'),
  defaultSearchTerm: requiredOrDefault('DEFAULT_SEARCH_TERM', 'kurti'),
  aiRequestTimeoutMs: Number(requiredOrDefault('AI_REQUEST_TIMEOUT_MS', '120000'))
};
