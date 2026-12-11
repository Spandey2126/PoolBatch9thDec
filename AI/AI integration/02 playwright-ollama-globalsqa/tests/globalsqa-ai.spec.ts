import { test, expect } from '@playwright/test';
import { askLlama } from '../src/ollamaClient';

test('GlobalsQA AI assisted validation', async ({ page }) => {
 await page.goto('https://www.globalsqa.com/samplepagetest/');
 await expect(page).toHaveTitle(/Global/);
 const text=(await page.locator('body').innerText()).slice(0,3000);
 const result=await askLlama('Analyze this page content and identify major sections.\n'+text);
 console.log(result);
 expect(result.length).toBeGreaterThan(10);
});