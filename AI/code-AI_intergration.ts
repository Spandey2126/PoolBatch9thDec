//testGenerator.ts
import { queryLLM } from "../utils/ollamaClient";
export async function generatePlaywrightTest(requirement: string) {
  const prompt = `
You are a QA automation expert.

Generate Playwright TypeScript test using:
- @playwright/test
- Proper assertions
- Clean structure

Requirement:
${requirement}
`;
  const generatedCode = await queryLLM(prompt);
  return generatedCode;
}
generatePlaywrightTest("navigate to google.com and verify the title is 'Google'").then((code) => {
  console.log("Generated Test Code:");
  console.log(code);
});

//ollamaClient
import axios from "axios";

const OLLAMA_URL = "http://localhost:11434/api/generate";

export async function queryLLM(prompt: string) {
  const response = await axios.post(OLLAMA_URL, {
    model: "llama3",
    prompt: prompt,
    stream: false
  });

  return response.data.response;
}

//sample.spec.ts
import { test, expect } from "@playwright/test";
import { generatePlaywrightTest } from "../ai/testGenerator";
test("sample test", async ({ page }) => {
  /*await page.goto("https://example.com");
  await expect(page).toHaveTitle(/Example/);*/
(async () => {
  const code = await generatePlaywrightTest(
    "Navigate to Google.com and search for 'Playwright testing'"
  );

  console.log(code);
})();
});