import 'dotenv/config';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { OllamaClient } from './ollama-client';
import { staticTestCases } from './static-test-cases';

const outputFile = path.resolve('generated/test-cases.txt');

const prompt = `You are a senior QA engineer. Create practical test cases for:
https://www.globalsqa.com/samplepagetest/

The page is a sample web form that may contain name, email, website, experience dropdown, expertise checkboxes, education radio buttons, alert interaction, comments, file upload and submit controls.

Produce plain text only. Include at least 15 functional and 10 non-functional test cases. For every case use this exact structure:
ID | Type | Scenario | Preconditions | Steps | Test Data | Expected Result

Cover positive, negative, boundary, usability, accessibility, performance, responsive behavior, compatibility, security-focused input handling, console errors and failed network resources. Do not claim that a test has executed.`;

async function main(): Promise<void> {
  await mkdir(path.dirname(outputFile), { recursive: true });
  const client = new OllamaClient();
  let content = staticTestCases;

  if (await client.isAvailable()) {
    try {
      const aiText = await client.generate(prompt);
      content = `AI-GENERATED TEST CASES USING ${process.env.OLLAMA_MODEL || 'llama3'}\n\n${aiText}\n`;
      console.log('Test cases generated successfully with Ollama.');
    } catch (error) {
      console.warn('Ollama generation failed; writing the built-in test cases instead.', error);
    }
  } else {
    console.warn('Ollama is unavailable; writing the built-in test cases instead.');
  }

  await writeFile(outputFile, content, 'utf8');
  console.log(`Saved: ${outputFile}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
