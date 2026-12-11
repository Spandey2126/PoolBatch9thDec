import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { generateWithOllama } from './ollama-client';

async function main(): Promise<void> {
  const promptPath = path.resolve('prompts/mobile-test-generator.txt');
  const outputDir = path.resolve('artifacts/generated-test-cases');
  const outputPath = path.join(outputDir, 'meesho-mobile-ai-test-cases.md');
  const prompt = await readFile(promptPath, 'utf8');
  const result = await generateWithOllama(prompt);
  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, `${result}\n`, 'utf8');
  console.log(`AI-generated test cases saved to: ${outputPath}`);
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
