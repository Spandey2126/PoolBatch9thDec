import { z } from 'zod';
import 'dotenv/config';

const envSchema = z.object({
  BASE_URL: z.string().url().default('https://opensource-demo.orangehrmlive.com'),
  LOGIN_PATH: z.string().startsWith('/').default('/web/index.php/auth/login'),
  OLLAMA_URL: z.string().url().default('http://127.0.0.1:11434'),
  OLLAMA_MODEL: z.string().min(1).default('llama3'),
  AI_REQUIRED: z.enum(['true', 'false']).default('false'),
  SECURITY_ENFORCE_HEADERS: z.enum(['true', 'false']).default('false'),
  PERF_MAX_LOAD_MS: z.coerce.number().positive().default(6000),
  PERF_MAX_TTFB_MS: z.coerce.number().positive().default(2500),
  PERF_MAX_FCP_MS: z.coerce.number().positive().default(3500),
  PERF_ITERATIONS: z.coerce.number().int().min(1).max(10).default(3)
});

export const env = envSchema.parse(process.env);
