import { queryLLM } from "../utils/ollamaClient";

export async function generateTest(req: string) {
  return await queryLLM(`Generate Playwright TypeScript test for: ${req}`);
}