// @ts-check
import { defineConfig } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 1,
  timeout: 30000,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
   browserName: process.env.BROWSER,
   headless: process.env.HEADLESS === 'true',
trace:'on',
screenshot:'on',
video:'on',
  } 
});