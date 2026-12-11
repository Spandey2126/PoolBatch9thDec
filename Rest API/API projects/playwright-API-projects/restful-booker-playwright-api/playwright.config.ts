import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });
const proxyServer = process.env.HTTPS_PROXY ?? process.env.HTTP_PROXY;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 2,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }]
  ],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://restful-booker.herokuapp.com',
    proxy: proxyServer ? { server: proxyServer } : undefined,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'User-Agent': 'Playwright-API-Learning-Project/1.0'
    }
  },
  outputDir: 'test-results/artifacts'
});
