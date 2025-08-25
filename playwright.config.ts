import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './__tests__/e2e',
  timeout: 30000,
  use: {
    headless: true,
    baseURL: 'http://localhost:3000',
    trace: 'on',
  },
  reporter: 'html',
});